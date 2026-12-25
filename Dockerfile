# ==========================================
# Build stage: Astro writes every page of the site into dist/.
# ==========================================
# The pages are the same on every processor: build them once, on the machine that builds the image.
FROM --platform=$BUILDPLATFORM node:24-alpine@sha256:da569d43a16b0fb87cfd57abdbf55e8bf7175a19683ebca4328bbddb68061a4c AS build

WORKDIR /app

# Install dependencies first to improve Docker layer caching.
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# ==========================================
# Runtime stage: nginx serves the pages as plain files, nothing else runs.
# ==========================================
FROM nginx:1.31-alpine@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8

# Links the image on GitHub's registry to this repository.
LABEL org.opencontainers.image.source=https://github.com/leclaudeur/hodi-sdk-docs

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
# The redirects the build wrote are nginx's configuration, not a page to serve.
COPY --from=build /app/dist/redirects.nginx /etc/nginx/redirects.conf
RUN rm /usr/share/nginx/html/redirects.nginx

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1/robots.txt || exit 1
