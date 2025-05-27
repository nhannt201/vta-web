# --- Stage 1: base image ---
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# --- Stage 2: chỉ copy production dependencies ---
FROM base AS deps-prod
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production

# --- Stage 3: production runner ---
FROM node:22-alpine AS runner
WORKDIR /app

RUN addgroup --system --gid 1001 nextgroup \
 && adduser --system --uid 1001 nextuser --ingroup nextgroup

# Copy production dependencies
COPY --from=deps-prod /app/node_modules ./node_modules

# Copy build artifacts từ local (đã build sẵn)
COPY ./.next-prod ./.next-prod
COPY ./public ./public
COPY package.json next.config.ts ./
COPY .env.production ./

RUN chown -R nextuser:nextgroup /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3001 \
    NEXT_TELEMETRY_DISABLED=1

USER nextuser
EXPOSE 3001
CMD ["yarn", "start"]