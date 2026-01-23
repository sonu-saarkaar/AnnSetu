import http from 'http';
import { Server as SocketServer } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import { realtimeEmitter } from './utils/realtime.js';

const server = http.createServer(app);
const io = new SocketServer(server, {
  cors: { origin: env.CLIENT_ORIGIN, methods: ['GET', 'POST'] },
});

io.on('connection', (socket) => {
  logger.info({ id: socket.id }, 'Socket connected');
  socket.on('disconnect', () => logger.info({ id: socket.id }, 'Socket disconnected'));
});

realtimeEmitter.on('broadcast', ({ event, payload }) => {
  io.emit(event, payload);
});

export const emitRealtimeUpdate = (event, payload) => io.emit(event, payload);

const start = async () => {
  await connectDB();
  server.listen(env.PORT, () => {
    logger.info(`🚀 Server running on port ${env.PORT}`);
  });
};

start();
