// 将 Pyodide 运行时复制到 public/pyodide，实现本地化部署（不依赖外部 CDN）
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";

const src = "node_modules/pyodide";
const dst = "public/pyodide";

const files = [
  "pyodide.js",
  "pyodide.mjs",
  "pyodide.asm.js",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];

if (existsSync(src)) {
  rmSync(dst, { recursive: true, force: true });
  mkdirSync(dst, { recursive: true });
  for (const f of files) {
    cpSync(src + "/" + f, dst + "/" + f, { force: true });
  }
  console.log("✓ Pyodide 已复制到 public/pyodide");
} else {
  console.warn("⚠ 未找到 node_modules/pyodide，跳过复制");
}
