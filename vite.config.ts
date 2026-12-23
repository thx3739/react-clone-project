import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
 // tailwindcss(): Tailwind 클래스를 css로 바꿔주는 vite 플러그인
 plugins: [react(), tailwindcss()],
});
