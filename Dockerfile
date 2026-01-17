# Build stage
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json bun.lockb* package-lock.json* ./
RUN npm install

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy custom nginx config for SPA routing
COPY --from=build /app/build /usr/share/nginx/html/tunes

# Configure nginx for the /tunes base path
RUN echo 'server { \
    listen 80; \
    server_name localhost; \
    root /usr/share/nginx/html; \
    index index.html; \
    location /tunes { \
        try_files $uri $uri/ /tunes/index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
