FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_API_URL
ARG VITE_API_KEY
ARG VITE_AUTH_DOMAIN
ARG VITE_PROJECT_ID
ARG VITE_STORAGE_BUCKET
ARG VITE_MESSAGING_SENDER_ID
ARG VITE_APP_ID
RUN test -n "$VITE_API_URL" \
    && test -n "$VITE_API_KEY" \
    && test -n "$VITE_AUTH_DOMAIN" \
    && test -n "$VITE_PROJECT_ID" \
    && test -n "$VITE_STORAGE_BUCKET" \
    && test -n "$VITE_MESSAGING_SENDER_ID" \
    && test -n "$VITE_APP_ID" \
    || (echo "VITE_API_URL and Firebase VITE_* build arguments are required" >&2 && exit 1)
RUN npm run build
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
