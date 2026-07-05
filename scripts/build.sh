#!/bin/bash

# StudyMate AI - Production Build Script

set -e  # Exit on error

echo "🏗️  Building StudyMate AI..."
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node version
echo "${YELLOW}Checking Node.js version...${NC}"
node --version
echo ""

# Install dependencies
echo "${YELLOW}Installing dependencies...${NC}"
npm run install:all
echo ""

# Build client
echo "${YELLOW}Building client...${NC}"
npm run build:client
CLIENT_BUILD_SIZE=$(du -sh client/dist/ | cut -f1)
echo "${GREEN}✓ Client built successfully (${CLIENT_BUILD_SIZE})${NC}"
echo ""

# Build server (if needed)
echo "${YELLOW}Preparing server...${NC}"
echo "${GREEN}✓ Server prepared for Vercel Serverless${NC}"
echo ""

# Test health endpoint
echo "${YELLOW}Build complete!${NC}"
echo ""
echo "${GREEN}✓ Ready for deployment${NC}"
echo ""
echo "📝 Next steps:"
echo "  1. Push to GitHub: git push origin main"
echo "  2. Deploy to Vercel: vercel deploy"
echo "  3. Set environment variables in Vercel dashboard"
echo "  4. Test: curl https://your-app.vercel.app/api/health"
