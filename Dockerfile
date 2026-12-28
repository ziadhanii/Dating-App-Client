# syntax=docker/dockerfile:1

# Build the Angular app.
FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve the static build with nginx, running as a non-root user.
FROM nginxinc/nginx-unprivileged:alpine AS final

# The production build talks to a relative `api/`, so nginx proxies that path to
# the API. Point API_URL at the API's address; it defaults to a service named api.
ENV API_URL=http://api:8080/

COPY deploy/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist/Dating-App/browser /usr/share/nginx/html

EXPOSE 8080
