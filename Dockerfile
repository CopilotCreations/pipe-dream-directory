FROM node:20.11-alpine

# Install pnpm
RUN corepack enable && corepack prepare pnpm@9 --activate

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source files
COPY . .

# Run tests
RUN pnpm test

# Validate and build
RUN pnpm validate:images && pnpm optimize:images && pnpm build

# Output is in /app/dist
# This container is for build purposes only, no runtime server needed
