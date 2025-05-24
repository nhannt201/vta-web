# --- Stage 1: base image với biến môi trường chung ---
FROM node:22-alpine AS base
# Cài thêm thư viện hệ thống cần thiết
RUN apk add --no-cache libc6-compat

WORKDIR /app

# --- Stage 2: cài full dependencies cho build ---
FROM base AS deps
# Copy manifest để cài nhanh
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# --- Stage 3: build application (sẽ tạo ra .next-prod) ---
FROM deps AS builder
# Copy toàn bộ source code
COPY . .
# Nếu có file env build
COPY .env.production .env
# Build Next.js với distDir = '.next-prod'
RUN yarn build

# --- Stage 4: production runner ---
FROM node:22-alpine AS runner
WORKDIR /app

# Tạo non-root user để chạy app
RUN addgroup --system --gid 1001 nextgroup \
 && adduser --system --uid 1001 nextuser --ingroup nextgroup

# Copy chỉ production dependencies
COPY --from=deps /app/node_modules ./node_modules
# Copy public và thư mục build .next-prod
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next-prod ./.next-prod
# Copy package.json và config nếu cần
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/.env.production ./.env.production

# Thiết lập quyền cho nextuser
RUN chown -R nextuser:nextgroup /app

# Thiết lập biến môi trường production
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3001 \
    NEXT_TELEMETRY_DISABLED=1

# Chuyển sang user non-root
USER nextuser

# Expose port và lệnh chạy
EXPOSE 3001
CMD ["yarn", "start"]