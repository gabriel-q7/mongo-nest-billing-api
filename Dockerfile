# ---- base ----
FROM node:20-alpine AS base
WORKDIR /app
COPY package.json package-lock.json* ./

# ---- deps ----
FROM base AS deps
RUN npm install --legacy-peer-deps

# ---- dev ----
FROM deps AS dev
COPY . .
EXPOSE 3000
CMD ["npm","run","start:dev"]

# ---- build ----
FROM deps AS build
COPY . .
RUN npm run build

# ---- prod ----
FROM node:20-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json* ./
RUN npm install --omit=dev
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["node","dist/main.js"]
