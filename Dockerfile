# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

# Copy file cấu hình và package
COPY package.json package-lock.json* ./
RUN npm install

# Copy toàn bộ code và build
COPY . .
RUN npm run build

# Stage 2: Serve bằng Nginx
FROM nginx:alpine

# Xóa config mặc định và thêm config mới nếu cần
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

# Nếu muốn custom Nginx config (tùy chọn)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
