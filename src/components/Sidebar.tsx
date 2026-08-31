import type { PanelId } from "../types";

interface Props {
  active: PanelId;
  onChange: (id: PanelId) => void;
}

const ITEMS: { id: PanelId; ico: string; label: string }[] = [
  { id: "calendar", ico: "▤", label: "日历日程" },
  { id: "schedule", ico: "▥", label: "大学课程表" },
  { id: "exams", ico: "⏱", label: "考试备战" },
  { id: "python", ico: "🐍", label: "Python 二级训练" },
  { id: "competition", ico: "🏆", label: "学科竞赛" },
  { id: "profile", ico: "▦", label: "学业档案" },
  { id: "books", ico: "📚", label: "我的书架" },
  { id: "goals", ico: "◈", label: "目标与规划" },
  { id: "skills", ico: "✦", label: "技能与研究兴趣" },
];

export default function Sidebar({ active, onChange }: Props) {
  return (
    <aside className="sidebar">
      <div className="profile">
        <img className="avatar" src="/touxiang.jpg" alt="头像" />
        <div>
          <div className="name">樊高运</div>
          <div className="sub">河南大学 · 能源化学 · 2025级</div>
        </div>
      </div>

      <nav className="menu">
        {ITEMS.map((it) => (
          <a
            key={it.id}
            className={"menu-item" + (active === it.id ? " active" : "")}
            onClick={() => onChange(it.id)}
          >
            <span className="ico">{it.ico}</span>
            {it.label}
          </a>
        ))}
      </nav>

      <div className="spacer" />
      <a className="intro-link" href="https://van.vagano.cn/" target="_blank" rel="noopener noreferrer">
        ↗ 个人介绍页面
      </a>
    </aside>
  );
}
