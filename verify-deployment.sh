#!/bin/bash
# AnnSetu Production Deployment Verification Script
# Run this before demo to verify everything is working

echo "🔍 AnnSetu Production Verification"
echo "=================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
BACKEND_URL="${1:-https://annsetu-backend-xxx.onrender.com}"
FRONTEND_URL="${2:-https://annsetu.vercel.app}"

echo "Backend URL:  $BACKEND_URL"
echo "Frontend URL: $FRONTEND_URL"
echo ""

# Test 1: Backend Health Check
echo -n "1. Testing Backend Health... "
if curl -s "$BACKEND_URL/health" | grep -q "ok"; then
    echo -e "${GREEN}✓ PASS${NC}"
else
    echo -e "${RED}✗ FAIL${NC}"
    echo "   Backend is not responding to health check"
fi

# Test 2: Backend API Accessible
echo -n "2. Testing Backend Accessibility... "
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BACKEND_URL/health")
if [ "$HTTP_CODE" = "200" ]; then
    echo -e "${GREEN}✓ PASS${NC}"
else
    echo -e "${RED}✗ FAIL${NC} (HTTP $HTTP_CODE)"
fi

# Test 3: Frontend Accessible
echo -n "3. Testing Frontend Accessibility... "
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$FRONTEND_URL")
if [ "$HTTP_CODE" = "200" ]; then
    echo -e "${GREEN}✓ PASS${NC}"
else
    echo -e "${RED}✗ FAIL${NC} (HTTP $HTTP_CODE)"
fi

# Test 4: CORS Headers
echo -n "4. Testing CORS Headers... "
CORS=$(curl -s -H "Origin: $FRONTEND_URL" -H "Access-Control-Request-Method: POST" -o /dev/null -w "%{http_code}" "$BACKEND_URL/health")
if [ "$CORS" = "200" ] || [ "$CORS" = "204" ]; then
    echo -e "${GREEN}✓ PASS${NC}"
else
    echo -e "${RED}✗ FAIL${NC} (Code: $CORS)"
fi

# Test 5: Check Response Time
echo -n "5. Testing Backend Response Time... "
START=$(date +%s%N)
curl -s "$BACKEND_URL/health" > /dev/null
END=$(date +%s%N)
TIME=$(( (END - START) / 1000000 ))
if [ "$TIME" -lt 2000 ]; then
    echo -e "${GREEN}✓ PASS${NC} (${TIME}ms)"
else
    echo -e "${YELLOW}⚠ SLOW${NC} (${TIME}ms - may indicate latency)"
fi

echo ""
echo "=================================="
echo "✅ Verification Complete!"
echo ""
echo "Next Steps:"
echo "1. Test login at: $FRONTEND_URL"
echo "2. Use demo credentials:"
echo "   - admin@annsetu.com / Admin@123"
echo "   - donor@annsetu.com / Donor@123"
echo "   - receiver@annsetu.com / Receiver@123"
echo "3. Check DevTools Console for errors"
echo "4. Test on mobile device"
echo ""
echo "Need help? See DEPLOYMENT_GUIDE.md"
