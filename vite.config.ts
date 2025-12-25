import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteStaticCopy } from "vite-plugin-static-copy";
// https://vite.dev/config/

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteStaticCopy({
      targets: [
        {
          src: "node_modules/leaflet/dist/images/*",
          dest: "leaflet/images",
        },
      ],
    }),
  ],
  server: {
    host: "0.0.0.0", // Gắn IP mong muốn
    port: 5173, // Tùy chọn
    proxy: {
      "/api": {
        target: "http://160.250.247.136:3000/",
        changeOrigin: true,
        secure: false,
        ws: true,
      },
      "/chatHub": {
        target: "http://160.250.247.136:3000/",
        changeOrigin: true,
        secure: false,
        ws: true, // QUAN TRỌNG với SignalR
      },
    },
  },
});

// Thông tin kết nối server
// Username: root
// Password: J2wHbjSjO7fQhA6Z
// Ip: 160.250.247.136
// Port: 22

// docker run -d -p 5173:80 --name exefe datnhm5/exefe:v2
// docker pull datnhm5/exefe:v2
// docker compose up -d exefe
// docker compose down exefe

// 105.5492836, 21.0274078;
// docker build -t datnhm5/exefe:v2 .
