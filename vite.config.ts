import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages 配信用。リポジトリ名に合わせて base を設定。
export default defineConfig({
  base: "/family-farm/",
  plugins: [react()],
});
