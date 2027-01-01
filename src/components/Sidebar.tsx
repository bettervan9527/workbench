import { useState } from "react";
import type { PanelId } from "../types";

interface Props {
  active: PanelId;
  onChange: (id: PanelId) => void;
}

const ITEMS: { id: PanelId; ico: string; label: string; short: string }[] = [
  { id: "calendar", ico: "▤", label: "日历日程", short: "日程" },
  { id: "schedule", ico: "▥", label: "大学课程表", short: "课表" },
  { id: "exams", ico: "⏱", label: "考试备战", short: "考试" },
  { id: "python", ico: "🐍", label: "Python 二级训练", short: "Python" },
  { id: "competition", ico: "🏆", label: "学科竞赛", short: "竞赛" },
  { id: "profile", ico: "▦", label: "学业档案", short: "档案" },
  { id: "books", ico: "📚", label: "我的书架", short: "书架" },
  { id: "goals", ico: "◈", label: "目标与规划", short: "规划" },
  { id: "skills", ico: "✦", label: "技能与研究兴趣", short: "技能" },
];

const MOBILE_PRIMARY_IDS: PanelId[] = ["calendar", "schedule", "exams"];

export default function Sidebar({ active, onChange }: Props) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSelect = (id: PanelId) => {
    onChange(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-top-row">
          <div className="profile" onClick={() => handleSelect("calendar")}>
            <img className="avatar" src="/touxiang.jpg" alt="头像" />
            <div>
              <div className="name">樊高运</div>
              <div className="sub">河南大学 · 能源化学 · 2025级</div>
            </div>
          </div>

          {/* 手机端精简主功能栏（仅保留核心入口） */}
          <div className="mobile-quick-nav">
            {ITEMS.filter((it) => MOBILE_PRIMARY_IDS.includes(it.id)).map((it) => (
              <button
                key={it.id}
                type="button"
                className={"mq-btn" + (active === it.id ? " active" : "")}
                onClick={() => handleSelect(it.id)}
              >
                {it.short}
              </button>
            ))}
            <a className="mq-btn mq-pack" href="/review-2027-01-02/">
              复习包
            </a>
          </div>

          {/* 手机端最右侧功能栏展开按钮 */}
          <button
            type="button"
            className={"mobile-menu-toggle" + (drawerOpen ? " open" : "")}
            aria-label="展开全部功能"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            <span className="mmt-ico">{drawerOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* 桌面端完整左侧导航 */}
        <nav className="menu desktop-menu">
          {ITEMS.map((it) => (
            <a
              key={it.id}
              className={"menu-item" + (active === it.id ? " active" : "")}
              onClick={() => handleSelect(it.id)}
            >
              <span className="ico">{it.ico}</span>
              {it.label}
            </a>
          ))}
        </nav>

        <div className="spacer" />

        <div className="sidebar-actions">
          <a className="pack-link" href="/review-2027-01-02/">
            📦 1月2日 手机复习包
          </a>
          <a className="intro-link" href="https://van.vagano.cn/" target="_blank" rel="noopener noreferrer">
            ↗ 个人介绍页面
          </a>
        </div>
      </aside>

      {/* 手机端点击最右侧按钮展开的右侧功能面板 */}
      {drawerOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="md-header">
              <div>
                <div className="md-title">全部功能</div>
                <div className="md-sub">河南大学 · 能源化学 · 2025级</div>
              </div>
              <button type="button" className="md-close" onClick={() => setDrawerOpen(false)}>
                ✕
              </button>
            </div>

            <a className="md-pack-banner" href="/review-2027-01-02/">
              <span>📦</span>
              <div>
                <strong>1月2日 手机复习包</strong>
                <small>日程图 · 有机刷题网 · 物化/习概 PDF</small>
              </div>
              <span className="md-arrow">→</span>
            </a>

            <div className="md-grid">
              {ITEMS.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  className={"md-item" + (active === it.id ? " active" : "")}
                  onClick={() => handleSelect(it.id)}
                >
                  <span className="md-ico">{it.ico}</span>
                  <span>{it.label}</span>
                </button>
              ))}
            </div>

            <a
              className="md-intro-link"
              href="https://van.vagano.cn/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ↗ 个人介绍页面
            </a>
          </div>
        </div>
      )}
    </>
  );
}
