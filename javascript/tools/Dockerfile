# Dockerfile — Node.js Application
#
# Multi-stage build:
#   Stage 1 (deps):    install ALL dependencies (including devDependencies)
#   Stage 2 (builder): compile/build the app (e.g., webpack, babel)
#   Stage 3 (runtime): copy only prod node_modules + compiled output

# ---- Stage 1: install dependencies ----
FROM node:20-alpine AS deps

WORKDIR /app

# Copy only package files first — Docker caches this layer until they change
COPY package.json package-lock.json ./

# Install all dependencies (including devDependencies needed for build)
RUN npm ci


# ---- Stage 2: build ----
FROM node:20-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Run your build step if needed (e.g., webpack, babel, next build)
# RUN npm run build


# ---- Stage 3: production runtime ----
FROM node:20-alpine AS runtime

# Set NODE_ENV to production — disables dev middleware, enables optimisations
ENV NODE_ENV=production

# Create a non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
WORKDIR /home/appuser/app

# Copy only production dependencies
COPY --from=deps /app/package.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copy compiled output (or source if not compiled)
COPY --from=builder --chown=appuser:appgroup /app/src ./src

USER appuser

# Expose application port
EXPOSE 3000

# Health check — adjust the URL to match your app
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "src/index.js"]
