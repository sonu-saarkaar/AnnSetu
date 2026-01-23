import crypto from 'crypto';
import { logger } from '../utils/logger.js';

// Store CSRF tokens in memory
// In production, use Redis for distributed systems
const csrfTokens = new Map();

// Generate CSRF token
export const generateCSRFToken = (req, res, next) => {
  const token = crypto.randomBytes(32).toString('hex');
  const sessionId = req.sessionID || req.ip;
  csrfTokens.set(token, { sessionId, createdAt: Date.now() });
  
  // Store in response so client can use it
  res.locals.csrfToken = token;
  next();
};

// Verify CSRF token for state-changing requests
export const verifyCSRFToken = (req, res, next) => {
  // Skip GET, HEAD, OPTIONS
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }
  
  const token = req.headers['x-csrf-token'];
  
  if (!token) {
    logger.warn({ path: req.path }, 'Missing CSRF token');
    return res.status(403).json({ success: false, message: 'Missing CSRF token' });
  }
  
  const tokenData = csrfTokens.get(token);
  
  if (!tokenData) {
    logger.warn({ path: req.path }, 'Invalid CSRF token');
    return res.status(403).json({ success: false, message: 'Invalid CSRF token' });
  }
  
  // Check if token is from correct session/IP
  const sessionId = req.sessionID || req.ip;
  if (tokenData.sessionId !== sessionId) {
    logger.warn({ path: req.path }, 'CSRF token session mismatch');
    return res.status(403).json({ success: false, message: 'CSRF token validation failed' });
  }
  
  // Remove used token
  csrfTokens.delete(token);
  
  next();
};

// Cleanup expired tokens every hour
setInterval(() => {
  const now = Date.now();
  const maxAge = 60 * 60 * 1000; // 1 hour
  
  for (const [token, data] of csrfTokens.entries()) {
    if (now - data.createdAt > maxAge) {
      csrfTokens.delete(token);
    }
  }
  logger.debug('CSRF token cache cleaned');
}, 60 * 60 * 1000);
