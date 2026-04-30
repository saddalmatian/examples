# Dockerfile — TypeScript / Node.js Application
#
# Multi-stage build:
#   Stage 1 (deps):    install ALL npm dependencies
#   Stage 2 (builder): compile TypeScript → JavaScript
#   Stage 3 (runtime): copy only compiled JS + production node_modules

# ---- Stage 1: install dependencies ----
FROM node:20-alpine AS deps

WORKDIR /app

# Copy only package files — maximises layer caching
COPY package.json package-lock.json tsconfig.json ./
RUN npm ci


# ---- Stage 2: compile TypeScript ----
FROM node:20-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/tsconfig.json ./
COPY src ./src

# Compile TypeScript to JavaScript — output goes to ./dist
RUN npx tsc --outDir dist --rootDir src


# ---- Stage 3: production runtime ----
FROM node:20-alpine AS runtime

ENV NODE_ENV=production

# Create a non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
WORKDIR /home/appuser/app

# Install only production dependencies
COPY --from=deps /app/package.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copy compiled JavaScript
COPY --from=builder --chown=appuser:appgroup /app/dist ./dist

USER appuser

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

# Run compiled JS — no TypeScript runtime needed in production
CMD ["node", "dist/index.js"]
