import { useState } from "react";
import type { Book } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { SEED_BOOKS } from "../data/books";

const BOOKS_KEY = "fgy_bookshelf_v1";

type Filter = "all" | Book["status"];

const STATUS_META: Record<Book["status"], { label: string; cls: string }> = {
  done: { label: "✓ 已学完", cls: "done" },
  studying: { label: "📖 在学", cls: "studying" },
  plan: { label: "⏳ 计划", cls: "plan" },
};

const COVERS = [
  "linear-gradient(135deg,#6366f1,#8b5cf6)",
  "linear-gradient(135deg,#0ea5e9,#06b6d4)",
  "linear-gradient(135deg,#f59e0b,#f97316)",
  "linear-gradient(135deg,#10b981,#059669)",
  "linear-gradient(135deg,#ec4899,#f43f5e)",
  "linear-gradient(135deg,#64748b,#334155)",
  "linear-gradient(135deg,#fb7185,#e11d48)",
  "linear-gradient(135deg,#a855f7,#6366f1)",
];

const GROUP_TITLES: { key: Book["group"]; name: string }[] = [
  { key: "sem", name: "📚 本学期书单 · 2026-2027 第一学期（能源化学）" },
  { key: "done", name: "✅ 已学过的书（2025-2026 学年）" },
  { key: "extra", name: "📖 课外书籍" },
];

/** 已被移除的种子书 id：合并时同时从用户已存数据中剔除（如征订表核实不适用能源化学的书） */
const REMOVED_SEED_IDS = ["sem-7", "sem-3"];

/** 合并种子：把新版种子中新增的书籍补入用户已保存的数据，并剔除已移除的种子书 */
function mergeSeeds(prev: Book[] | null): Book[] {
  const base = (prev ?? []).filter((b) => !REMOVED_SEED_IDS.includes(b.id));
  const ids = new Set(base.map((b) => b.id));
  const merged = [...base];
  for (const s of SEED_BOOKS) if (!ids.has(s.id)) merged.push(s);
  return merged;
}

export default function BookshelfPage() {
  const [books, setBooks] = useLocalStorage<Book[]>(BOOKS_KEY, mergeSeeds);
  const [filter, setFilter] = useState<Filter>("all");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    title: "",
    course: "",
    author: "",
    publisher: "",
    isbn: "",
    price: "",
    term: "2026-2027第一学期",
    status: "plan" as Book["status"],
    group: "sem" as Book["group"],
  });

  const count = (s?: Book["status"]) => books.filter((b) => !s || b.status === s).length;

  const filtered = books.filter((b) => filter === "all" || b.status === filter);

  const cycleStatus = (id: string) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, status: b.status === "plan" ? "studying" : b.status === "studying" ? "done" : "plan" } : b
      )
    );
  };

  const remove = (id: string) => {
    if (window.confirm("从书架移除这本书？")) setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  const addBook = () => {
    if (!form.title.trim()) return;
    setBooks((prev) => [
      {
        id: "u-" + Date.now(),
        title: form.title.trim(),
        course: form.course.trim() || "未关联课程",
        author: form.author.trim() || "—",
        publisher: form.publisher.trim() || "—",
        isbn: form.isbn.trim() || undefined,
        price: form.price.trim() || undefined,
        term: form.term,
        status: form.status,
        group: form.group,
      },
      ...prev,
    ]);
    setForm({ ...form, title: "", course: "", author: "", publisher: "", isbn: "", price: "" });
    setShowAdd(false);
  };

  return (
    <div>
      <h2 className="panel-title">📚 我的书架</h2>
      <p className="panel-desc">参考河南大学 2026-2027 学年第一学期能源化学征订书单整理，点击状态徽章可切换「已学完 / 在学 / 计划」。</p>

      <div className="bs-stats">
        <div className="bs-stat"><b>{books.length}</b>总藏书</div>
        <div className="bs-stat"><b>{count("done")}</b>已学完</div>
        <div className="bs-stat"><b>{count("studying")}</b>在学</div>
        <div className="bs-stat"><b>{count("plan")}</b>计划</div>
      </div>

      <div className="bs-toolbar">
        <div className="bs-filters">
          {([["all", "全部"], ["done", "已学完"], ["studying", "在学"], ["plan", "计划"]] as [Filter, string][]).map(([f, label]) => (
            <button
              key={f}
              className={"chip" + (filter === f ? " on" : "")}
              onClick={() => setFilter(f)}
            >
              {label}
            </button>
          ))}
        </div>
        <button className="btn-today" onClick={() => setShowAdd(!showAdd)}>
          {showAdd ? "收起表单" : "＋ 添加书籍"}
        </button>
      </div>

      {showAdd && (
        <div className="card bs-form">
          <div className="bs-form-grid">
            <input placeholder="书名 *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <input placeholder="对应课程" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} />
            <input placeholder="主编" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
            <input placeholder="出版社" value={form.publisher} onChange={(e) => setForm({ ...form, publisher: e.target.value })} />
            <input placeholder="ISBN" value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} />
            <input placeholder="定价（元）" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <select value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })}>
              {["2025-2026第一学期", "2025-2026第二学期", "2026-2027第一学期", "2026-2027第二学期"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Book["status"] })}>
              <option value="plan">⏳ 计划</option>
              <option value="studying">📖 在学</option>
              <option value="done">✓ 已学完</option>
            </select>
            <select value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value as Book["group"] })}>
              <option value="sem">📚 本学期书单</option>
              <option value="done">✅ 已学过的书</option>
              <option value="extra">📖 课外书籍</option>
            </select>
          </div>
          <button className="btn-today" onClick={addBook} disabled={!form.title.trim()}>
            添加到书架
          </button>
        </div>
      )}

      {GROUP_TITLES.map((g) => {
        const items = filtered.filter((b) => b.group === g.key);
        return (
          <div key={g.key} className="bs-group">
            <h3 className="bs-group-title">{g.name} <span className="bs-group-count">{items.length} 本</span></h3>
            {items.length ? (
              <div className="bs-grid">
                {items.map((b, i) => (
                  <div className="card bs-book" key={b.id}>
                    <div className="bs-cover" style={{ background: COVERS[i % COVERS.length] }}>
                      <span className="bs-cover-title">{b.title.length > 8 ? b.title.slice(0, 8) + "…" : b.title}</span>
                      <span className="bs-cover-course">{b.course}</span>
                    </div>
                    <div className="bs-info">
                      <div className="bs-title" title={b.title}>{b.title}</div>
                      <div className="bs-meta">{b.author} · {b.publisher}</div>
                      <div className="bs-meta">{b.term}</div>
                      <div className="bs-meta">
                        课程：{b.course}
                        {b.isbn ? ` · ISBN ${b.isbn}` : ""}
                        {b.price ? ` · ¥${b.price}` : ""}
                      </div>
                      <div className="bs-actions">
                        <button
                          className={"bs-status " + STATUS_META[b.status].cls}
                          title="点击切换状态"
                          onClick={() => cycleStatus(b.id)}
                        >
                          {STATUS_META[b.status].label}
                        </button>
                        <button className="bs-del" title="移除" onClick={() => remove(b.id)}>
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : g.key === "extra" ? (
              <div className="bs-empty" onClick={() => setShowAdd(true)}>
                📖 暂无课外书籍 — 点击右上角「＋ 添加书籍」收录你正在读 / 想读的好书
              </div>
            ) : null}
          </div>
        );
      })}

      {filtered.length === 0 && <div className="empty-tip">当前筛选下没有书籍。</div>}
    </div>
  );
}
