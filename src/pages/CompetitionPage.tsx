import { useState } from "react";
import { COMPETITIONS } from "../data/competitions";

const TAGS = ["全部", "化学", "数学编程", "能源环保", "创新创业", "通识"] as const;
const LEVELS = ["全部", "国家级", "省级", "校级"] as const;

const TAG_CN: Record<string, string> = {
  化学: "⚗ 化学专业",
  数学编程: "∑ 数学编程",
  能源环保: "♻ 能源环保",
  创新创业: "✧ 创新创业",
  通识: "🌐 专业不限",
};

export default function CompetitionPage() {
  const [tag, setTag] = useState<(typeof TAGS)[number]>("全部");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("全部");

  const list = COMPETITIONS.filter((c) => (tag === "全部" || c.tag === tag) && (level === "全部" || c.level === level));
  const stars = COMPETITIONS.filter((c) => c.star);

  return (
    <>
      <div className="page-title">学科竞赛专区</div>
      <div className="page-desc">
        依据《河南大学本科生学科竞赛管理办法》（校发〔2023〕119号）竞赛目录，筛选出<b>能源化学专业（化学与分子科学学院）</b>可参加的竞赛
      </div>

      {stars.length > 0 && (
        <div className="card comp-star-card">
          <div className="comp-star-title">⭐ 重点推荐</div>
          <div className="comp-star-list">
            {stars.map((c) => (
              <div key={c.id + c.name} className="comp-star-item">
                <span className="comp-star-name">{c.name}</span>
                <span className={"comp-level comp-level-" + c.level}>{c.level}</span>
                <span className="comp-star-reason">{c.org} 组织 · {c.scope}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bs-toolbar">
        <div className="bs-filters">
          {TAGS.map((t) => (
            <button key={t} className={"chip" + (tag === t ? " on" : "")} onClick={() => setTag(t)}>
              {t === "全部" ? "全部分类" : TAG_CN[t]}
            </button>
          ))}
          <span className="comp-level-sep" />
          {LEVELS.map((l) => (
            <button key={l} className={"chip chip-mini" + (level === l ? " on" : "")} onClick={() => setLevel(l)}>
              {l}
            </button>
          ))}
        </div>
        <span className="comp-count">共 {list.length} 项</span>
      </div>

      <div className="comp-grid">
        {list.map((c) => (
          <div key={c.id + c.name} className="card comp-card">
            <div className="comp-head">
              <div className="comp-name-wrap">
                <span className={"comp-level comp-level-" + c.level}>{c.level}</span>
                <h3 className="comp-name">{c.name}</h3>
              </div>
              <span className="comp-tag">{TAG_CN[c.tag]}</span>
            </div>
            <p className="comp-intro">{c.intro}</p>
            <div className="comp-meta">
              <div>
                <span className="comp-label">校内组织</span>
                {c.org}
              </div>
              <div>
                <span className="comp-label">主办单位</span>
                {c.host}
              </div>
              <div>
                <span className="comp-label">参赛范围</span>
                {c.scope}
              </div>
            </div>
            {c.url && (
              <a className="comp-url" href={c.url} target="_blank" rel="noopener noreferrer">
                官网 ↗
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="page-desc comp-foot">
        注：校内目录序号为《河南大学本科生学科竞赛管理办法》附件编号；省级/国家级赛事以各承办学院或教务处通知为准报名，高一级赛事下设的省级、校级选拔赛直接认定为相应等级。
      </div>
    </>
  );
}
