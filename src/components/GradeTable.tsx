import { useEffect, useMemo, useState } from "react";
import type { Grade } from "../types";
import { TERM_OPTIONS } from "../data";
import { useGradesStore, GRADE_SEED_KEY, GRADE_KEY } from "../store";
import { DEFAULT_GRADES } from "../data";

const TERM_ALIAS: Record<string, string> = {
  "大一上": "2025-2026第一学期",
  "大一下": "2025-2026第二学期",
};

/** 化学强相关课程 */
export function isChem(name: string) {
  return /化学|无机|分析/.test(name);
}

/** 计算机强相关课程（含数学） */
export function isCS(name: string) {
  return /人工智能|计算机|编程|程序设计|Python|算法|机器学习|数据分析|数学|代数|概率|数理统计/.test(name);
}

/** 成绩转排序数值：百分制直接取数，等级制映射绩点 */
function scoreRank(v: string) {
  if (!v) return -1;
  const n = parseFloat(v);
  if (!isNaN(n)) return n;
  const map: Record<string, number> = { "A+": 4.3, A: 4.0, "A-": 3.7, "B+": 3.3, B: 3.0, "B-": 2.7, "C+": 2.3, C: 2.0, "C-": 1.7, "D+": 1.3, D: 1.0, "D-": 0.7, F: 0 };
  const key = v.trim().toUpperCase();
  return key in map ? map[key] : -1;
}

export default function GradeTable() {
  const [grades, setGrades] = useGradesStore();
  const [term, setTerm] = useState(TERM_OPTIONS[0]);
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [gpa, setGpa] = useState("");

  // 首次使用种子数据（与旧版工作台同 key，数据无缝延续）
  useEffect(() => {
    if (!localStorage.getItem(GRADE_SEED_KEY)) {
      localStorage.setItem(GRADE_SEED_KEY, "1");
      localStorage.setItem(GRADE_KEY, JSON.stringify(DEFAULT_GRADES));
      setGrades(DEFAULT_GRADES);
    }
  }, [setGrades]);

  const groups = useMemo(() => {
    const map = new Map<string, Grade[]>();
    grades.forEach((g) => {
      const t = TERM_ALIAS[g.term] || g.term || "未分类";
      if (!map.has(t)) map.set(t, []);
      map.get(t)!.push({ ...g, term: t });
    });
    map.forEach((list) => list.sort((a, b) => scoreRank(b.score) - scoreRank(a.score)));
    return map;
  }, [grades]);

  const update = (idx: number, field: keyof Grade, val: string) => {
    setGrades((list) => list.map((g, i) => (i === idx ? { ...g, [field]: val } : g)));
  };

  const remove = (idx: number) => {
    setGrades((list) => list.filter((_, i) => i !== idx));
  };

  const add = () => {
    if (!name.trim() || !score.trim()) {
      alert("请填写课程名称和成绩");
      return;
    }
    setGrades((list) => [...list, { term, name: name.trim(), score: score.trim(), gpa: gpa.trim() }]);
    setName("");
    setScore("");
    setGpa("");
  };

  return (
    <div className="card" style={{ marginTop: 16 }}>
      <h3>
        <span className="dot" />
        成绩档案
      </h3>
      <div className="grade-table">
        <div className="grade-row grade-head">
          <span>课程</span>
          <span>成绩</span>
          <span>绩点</span>
          <span />
        </div>
        {!groups.size && <div className="grade-empty">暂无成绩记录，请在下方添加</div>}
        {[...groups.entries()].map(([t, list]) => (
          <div key={t} className="grade-group">
            <div className="grade-group-title">
              <span>{t}</span>
              <span className="cnt">{list.length} 门</span>
            </div>
            {list.map((g, i) => {
              const chem = isChem(g.name);
              const cs = isCS(g.name);
              const cls = chem ? "chem-row" : cs ? "cs-row" : "";
              return (
                <div key={i} className={"grade-row" + (cls ? " " + cls : "")}>
                  <input type="text" value={g.name} placeholder="课程" onChange={(e) => update(i, "name", e.target.value)} />
                  <input type="text" value={g.score} placeholder="成绩" className="score" onChange={(e) => update(i, "score", e.target.value)} />
                  <input type="number" step="0.01" value={g.gpa} placeholder="绩点" onChange={(e) => update(i, "gpa", e.target.value)} />
                  <button className="del" title="删除" onClick={() => remove(i)}>
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="grade-add">
        <select value={term} onChange={(e) => setTerm(e.target.value)}>
          {TERM_OPTIONS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <input type="text" value={name} placeholder="课程名称" onChange={(e) => setName(e.target.value)} />
        <input type="text" value={score} placeholder="成绩(等级/分)" onChange={(e) => setScore(e.target.value)} />
        <input type="number" step="0.01" value={gpa} placeholder="绩点(选填)" onChange={(e) => setGpa(e.target.value)} />
        <button className="add-btn" onClick={add}>
          ＋ 添加
        </button>
      </div>
    </div>
  );
}
