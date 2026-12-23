import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";
import mdx from "@astrojs/mdx";
import { SITE, URL_BASE } from "./src/data/site.js";

// 静态构建，界面全部用 xxd-ui-kit（public/xxd/ 里的一份，在 xxd-ui-kit 里 pnpm xxd sync 更新）。域名和端口在 src/data/site.js。
// 部署在根路径；放到子路径时用 SITE_URL / BASE_PATH 构建（正文里手写的 /xxx 链接由 scripts/base-links.mjs 在构建后补前缀）。
export default defineConfig({
  site: process.env.SITE_URL || URL_BASE,
  base: process.env.BASE_PATH || "/",
  trailingSlash: "always",
  server: { port: SITE.port },
  integrations: [mdx()],
  build: { format: "directory" },
  // 各语言的页面深浅不一样，引用一律写 @/…，翻译时原样照抄
  vite: { resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } } },
});
