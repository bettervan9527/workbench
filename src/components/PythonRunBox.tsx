import { useState } from "react";

/**
 * 浏览器内 Python 运行终端（基于 Pyodide WebAssembly）
 * 用户可编辑代码、提供 stdin 输入并运行，查看 stdout/stderr 输出
 * 加载顺序：本地部署 /pyodide/ → jsdelivr CDN → pyodide.org CDN，失败自动重试
 */

const PYODIDE_INDEX_URLS = [
  "/pyodide/",
  "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
  "https://cdn.pyodide.org/v0.26.4/full/",
];

let pyodidePromise: Promise<any> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("脚本加载失败: " + src));
    document.head.appendChild(s);
  });
}

async function loadPyodideSafe(): Promise<any> {
  const w = window as any;
  for (const url of PYODIDE_INDEX_URLS) {
    try {
      if (!w.loadPyodide) {
        await loadScript(url + "pyodide.js");
      }
      if (w.loadPyodide) {
        return await w.loadPyodide({ indexURL: url });
      }
    } catch {
      // 尝试下一个来源
    }
  }
  throw new Error("Python 运行环境加载失败：无法连接 Pyodide，请检查网络后重试");
}

function getPyodide(): Promise<any> {
  if (!pyodidePromise) {
    pyodidePromise = loadPyodideSafe().catch((e) => {
      pyodidePromise = null; // 失败后允许下次点击重试
      throw e;
    });
  }
  return pyodidePromise;
}

export default function PythonRunBox({ initialCode }: { initialCode: string }) {
  const [code, setCode] = useState(initialCode);
  const [stdinText, setStdinText] = useState("");
  const [output, setOutput] = useState("");
  const [err, setErr] = useState("");
  const [phase, setPhase] = useState<"idle" | "loading" | "running">("idle");

  async function run() {
    if (phase === "running") return;
    setOutput("");
    setErr("");
    setPhase("loading");
    try {
      const py = await getPyodide();
      setPhase("running");
      const lines = stdinText.split("\n");
      py.setStdin({ stdin: () => lines.shift() ?? "" });
      py.setStdout({ batched: (t: string) => setOutput((o) => o + t + "\n") });
      py.setStderr({ batched: (t: string) => setErr((e) => e + t + "\n") });
      await py.runPythonAsync(code);
    } catch (e: any) {
      setErr((prev) => prev + String(e?.message ?? e) + "\n");
    } finally {
      setPhase("idle");
    }
  }

  return (
    <div className="py-run">
      <div className="py-run-head">
        <span className="py-run-dots">
          <i className="py-run-dot r" />
          <i className="py-run-dot y" />
          <i className="py-run-dot g" />
        </span>
        <span className="py-run-title">python · pyodide 0.26.4</span>
        <span className="py-run-hint">支持 input() 输入，每行一条</span>
      </div>
      <textarea
        className="py-run-editor"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        aria-label="Python 代码"
      />
      <div className="py-run-row">
        <span className="py-run-stdin-label">输入</span>
        <textarea
          className="py-run-stdin"
          placeholder="input() 内容，每行一条，可留空"
          value={stdinText}
          onChange={(e) => setStdinText(e.target.value)}
          rows={2}
          aria-label="程序输入"
        />
        <button className="btn-today py-run-btn" onClick={run} disabled={phase === "running" || phase === "loading"}>
          {phase === "loading"
            ? "加载中…"
            : phase === "running"
            ? "运行中…"
            : "▶ 运行"}
        </button>
        <button
          className="py-run-reset"
          onClick={() => {
            setCode(initialCode);
            setOutput("");
            setErr("");
          }}
        >
          重置
        </button>
      </div>
      {phase === "loading" && (
        <div className="py-run-loading">
          <span className="py-spin" />
          正在加载 Python 运行环境，首次约需 10~30 秒…
        </div>
      )}
      <pre className={"py-run-output" + (err ? " has-err" : "")}>
        {output || err || <span className="py-run-empty">// 运行结果将显示在这里</span>}
      </pre>
    </div>
  );
}
