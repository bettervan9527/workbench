import { useEffect, useRef, useState } from "react";
import { AI_SYSTEM_PROMPT, clearApiKey, getApiKey, setApiKey, streamChat, type ChatMsg } from "../lib/ai";

interface Props {
  title: string;
  context: string;
  onClose: () => void;
}

interface UiMsg {
  role: "user" | "ai";
  content: string;
  loading?: boolean;
}

const KEY_URL = "https://platform.deepseek.com/";

/** AI 讲解对话面板（DeepSeek 流式） */
export default function AIChatPanel({ title, context, onClose }: Props) {
  const [keyInput, setKeyInput] = useState("");
  const [showKey, setShowKey] = useState(!getApiKey());
  const [msgs, setMsgs] = useState<UiMsg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const autoSent = useRef(false);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs]);

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    if (!getApiKey()) {
      setShowKey(true);
      setErr("请先填写 DeepSeek API Key 后再提问");
      return;
    }
    setErr("");
    const history: ChatMsg[] = msgs.map((m) => ({ role: m.role === "ai" ? "assistant" : "user", content: m.content }));
    const payload: ChatMsg[] = [{ role: "system", content: AI_SYSTEM_PROMPT }, ...history, { role: "user", content: text }];
    setMsgs((m) => [...m, { role: "user", content: text }, { role: "ai", content: "", loading: true }]);
    setInput("");
    setBusy(true);
    const ac = new AbortController();
    abortRef.current = ac;
    let acc = "";
    try {
      await streamChat(payload, (d) => {
        acc += d;
        setMsgs((m) => {
          const next = [...m];
          next[next.length - 1] = { role: "ai", content: acc };
          return next;
        });
      }, ac.signal);
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") {
        const msg = (e as Error)?.message || "AI 请求失败，请检查 Key 与网络连接";
        setErr(msg === "NO_KEY" ? "未配置 API Key" : msg);
        setMsgs((m) => {
          const next = [...m];
          if (next[next.length - 1]?.loading) next.pop();
          return next;
        });
      }
    }
    setBusy(false);
    abortRef.current = null;
  };

  const saveKey = () => {
    if (!keyInput.trim()) return;
    setApiKey(keyInput);
    setKeyInput("");
    setShowKey(false);
    setErr("");
    if (!autoSent.current) {
      autoSent.current = true;
      send(context);
    }
  };

  // 首次打开且已有 Key 时自动讲解
  useEffect(() => {
    if (!autoSent.current && getApiKey()) {
      autoSent.current = true;
      send(context);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="ai-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ai-panel">
        <div className="ai-head">
          <div className="ai-head-left">
            <span className="ai-logo">🤖</span>
            <div>
              <div className="ai-title">{title}</div>
              <div className="ai-sub">AI 讲解 · DeepSeek · 流式回答</div>
            </div>
          </div>
          <button className="ai-close" onClick={onClose} aria-label="关闭">
            ✕
          </button>
        </div>

        {showKey ? (
          <div className="ai-key-box">
            <div className="ai-key-tip">
              首次使用需要配置 DeepSeek API Key。在 <a href={KEY_URL} target="_blank" rel="noreferrer">platform.deepseek.com</a>{" "}
              注册获取（新用户赠送额度），Key 仅保存在你的浏览器本地。
            </div>
            <div className="ai-key-row">
              <input
                className="ai-key-input"
                placeholder="粘贴 sk- 开头的 API Key"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                type="password"
              />
              <button className="btn-today" onClick={saveKey} disabled={!keyInput.trim()}>
                保存并开始讲解
              </button>
            </div>
          </div>
        ) : (
          <div className="ai-key-done">
            <span className="ai-key-ok">✓ Key 已配置</span>
            <button className="ai-key-change" onClick={() => setShowKey(true)}>
              更换
            </button>
            <button
              className="ai-key-change"
              onClick={() => {
                if (window.confirm("清除已保存的 API Key？")) {
                  clearApiKey();
                  setShowKey(true);
                }
              }}
            >
              清除
            </button>
          </div>
        )}

        <div className="ai-list" ref={listRef}>
          {msgs.length === 0 && !showKey && (
            <div className="ai-welcome">点击下方按钮或直接输入问题，AI 将结合题目讲解。</div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={"ai-msg " + m.role}>
              <div className="ai-bubble">
                {m.role === "ai" && m.loading ? (
                  <span className="ai-typing">
                    <span className="ai-dot" />
                    <span className="ai-dot" />
                    <span className="ai-dot" />
                  </span>
                ) : (
                  m.content.split("\n").map((line, j) => (
                    <span key={j}>
                      {line}
                      {j < m.content.split("\n").length - 1 && <br />}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}
          {err && <div className="ai-err">⚠ {err}</div>}
        </div>

        <div className="ai-input-row">
          <input
            className="ai-input"
            placeholder="追问：例如“为什么选这个？有什么更快的解法？”"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send(input)}
            disabled={busy}
          />
          <button className="btn-today ai-send" onClick={() => (busy ? abortRef.current?.abort() : send(input))}>
            {busy ? "停止" : "发送"}
          </button>
        </div>
      </div>
    </div>
  );
}
