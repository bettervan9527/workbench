/** DeepSeek AI 客户端（浏览器直连，OpenAI 兼容接口） */

export interface ChatMsg {
  role: "system" | "user" | "assistant";
  content: string;
}

const API_URL = "https://api.deepseek.com/chat/completions";
const MODEL = "deepseek-chat";
const KEY_STORE = "fgy_deepseek_key";

export function getApiKey(): string {
  return localStorage.getItem(KEY_STORE) || "";
}

export function setApiKey(key: string): void {
  const k = key.trim();
  if (k) localStorage.setItem(KEY_STORE, k);
}

export function clearApiKey(): void {
  localStorage.removeItem(KEY_STORE);
}

/**
 * 流式对话：以 SSE 方式请求 DeepSeek，增量回调 onDelta，返回完整回复。
 * 未配置 Key 时抛出 Error("NO_KEY")。
 */
export async function streamChat(
  messages: ChatMsg[],
  onDelta: (text: string) => void,
  signal?: AbortSignal
): Promise<string> {
  const key = getApiKey();
  if (!key) throw new Error("NO_KEY");

  const resp = await fetch(API_URL, {
    method: "POST",
    signal,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      stream: true,
      temperature: 0.5,
      max_tokens: 900,
    }),
  });

  if (!resp.ok) {
    let msg = `请求失败（${resp.status}）`;
    try {
      const j = await resp.json();
      msg = j?.error?.message || msg;
    } catch {
      /* 忽略非 JSON 错误体 */
    }
    throw new Error(msg);
  }

  const reader = resp.body!.getReader();
  const decoder = new TextDecoder();
  let full = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    for (const line of chunk.split("\n")) {
      const t = line.trim();
      if (!t.startsWith("data:")) continue;
      const data = t.slice(5).trim();
      if (!data || data === "[DONE]") continue;
      try {
        const j = JSON.parse(data);
        const delta = j?.choices?.[0]?.delta?.content;
        if (delta) {
          full += delta;
          onDelta(delta);
        }
      } catch {
        /* 忽略不完整 SSE 行 */
      }
    }
  }
  return full;
}

/** 构建题目讲解的系统提示词 */
export const AI_SYSTEM_PROMPT =
  "你是计算机二级 Python 语言程序设计考试的资深辅导老师，擅长用中文通俗讲解。回答要求：1) 先给出结论再解释；2) 指出题目考查的知识点（对应考试大纲章节）；3) 说明易错点与解题技巧；4) 简洁有条理，可用小标题分点，不使用 Markdown 表格。";
