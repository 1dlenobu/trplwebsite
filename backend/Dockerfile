# ============================================================
# Multi-stage Dockerfile for Strapi v4+ Production
# ============================================================

# ── Build Stage ──────────────────────────────────────────
FROM node:18-alpine AS build

# Set working directory
WORKDIR /app

# Install dependencies first (better Docker cache)
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY . .

# Build the application
RUN npm run build

# ── Production Stage ─────────────────────────────────────
FROM node:18-alpine AS production

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Create non-root user
RUN addgroup -g 1001 -S strapi && \
    adduser -S strapi -u 1001

# Set working directory
WORKDIR /app

# Copy built application from build stage
COPY --from=build --chown=strapi:strapi /app ./

# Create necessary directories with proper permissions
RUN mkdir -p /app/public/uploads && \
    chown -R strapi:strapi /app/public/uploads

# Switch to non-root user
USER strapi

# Expose port
EXPOSE 1337

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node healthcheck.js

# Start application with dumb-init
ENTRYPOINT ["dumb-init", "--"]
CMD ["npm", "start"]