# Multi-stage Dockerfile for high-performance and lightweight production deployment
# Stage 1: Build the application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency definition files
COPY package*.json ./

# Install all dependencies including devDependencies for compilation
RUN npm ci

# Copy all source files
COPY . .

# Build both client SPA assets and bundle server.ts with esbuild
RUN npm run build

# Stage 2: Production runner
FROM node:20-alpine AS runner

WORKDIR /app

# Ensure we run in production mode
ENV NODE_ENV=production

# Copy package descriptors for installing production dependencies
COPY package*.json ./

# Install only production dependencies to keep image extremely lightweight
RUN npm ci --omit=dev

# Copy the built production assets and bundled server from the builder stage
COPY --from=builder /app/dist ./dist

# Expose the dynamic port (Cloud Run automatically injects the PORT environment variable, defaulting to 8080)
EXPOSE 8080

# Start the Node.js server
CMD ["npm", "start"]
