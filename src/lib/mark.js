// 本站标志：只有 public/favicon.svg 一份。顶栏里要跟着主题反色，所以把里面的路径读出来内嵌
import { readFileSync } from "node:fs";
import { join } from "node:path";
const svg = readFileSync(join(process.cwd(), "public/favicon.svg"), "utf8");
export const MARK_PATHS = [...svg.matchAll(/<path class="f"[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
