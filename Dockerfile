# Multi-stage Docker build for ERC20 Indexer
# Stage 1: Dependencies and Build
FROM oven/bun:1 AS builder

# Install build dependencies
RUN apt-get update && apt-get install -y \
  git \
  curl \
  python3 \
  make \
  g++ \
  && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package files for dependency installation
COPY package.json bun.lockb* ./
COPY tsconfig.json ./

# Install all dependencies (including dev dependencies for building)
# Use --ignore-scripts to skip native module compilation
RUN bun install --frozen-lockfile --ignore-scripts

# Copy source code
COPY . .

# Build the TypeScript application
RUN bun run build

# Stage 2: Production Runtime
FROM oven/bun:1-alpine AS production

# Install minimal runtime dependencies
RUN apk add --no-cache \
  curl \
  dumb-init

# Set working directory
WORKDIR /app

# Copy package files and install production dependencies only
COPY package.json bun.lockb* ./

# Install production dependencies
# Use --ignore-scripts to skip native module compilation (bufferutil, utf-8-validate are optional)
RUN bun install --frozen-lockfile --production --ignore-scripts

# Copy built application from builder stage
COPY --from=builder /app/lib ./lib
COPY --from=builder /app/schema.graphql ./schema.graphql
COPY --from=builder /app/src/abi ./src/abi
COPY --from=builder /app/db ./db

# Create non-root user for security
RUN addgroup -g 1001 -S bunuser && \
  adduser -S bunuser -u 1001 -G bunuser && \
  chown -R bunuser:bunuser /app

# Switch to non-root user
USER bunuser

# Expose GraphQL server port
EXPOSE 4350

# Health check for the application
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD curl -f http://localhost:4350/graphql || exit 1

# Use dumb-init to handle signals properly in containers
ENTRYPOINT ["dumb-init", "--"]

# Default command (runs the indexer)
CMD ["bun", "run", "lib/main.js"]
