import { useEffect, useMemo, useState } from "react";
import type { Course } from "../types";
import { DEFAULT_TIMETABLE } from "../data";
import { useTimetableStore, TT_KEY, TT_SEED_KEY } from "../store";
import { COLORS, DAYS, PERIOD_COUNT, PERIOD_TIMES, WEEK_CN, courseActive, currentWeek, fmtMD, weekDates } from "../lib/date";

interface ModalState {
  day: number;
  start: number;
  mode: "add" | "edit" | "list";
}

export default function TimetablePage() {
  const [courses, setCourses] = useTimetableStore();
  const [week, setWeek] = useState(currentWeek());
  const [modal, setModal] = useState<ModalState | null>(null);
  const [editName, setEditName] = useState("");
  const [editLoc, setEditLoc] = useState("");
  const [newName, setNewName] = useState("");
  const [newLoc, setNewLoc] = useState("");

  // 首次使用默认课表（与旧版工作台同 key）；版本升级时自动补全缺失教室
  useEffect(() => {
    const seeded = localStorage.getItem(TT_SEED_KEY);
    if (!seeded) {
      localStorage.setItem(TT_SEED_KEY, "2");
      localStorage.setItem(TT_KEY, JSON.stringify(DEFAULT_TIMETABLE));
      setCourses(DEFAULT_TIMETABLE);
    } else if (seeded !== "2") {
      try {
        const raw = localStorage.getItem(TT_KEY);
        if (raw) {
          const list = JSON.parse(raw) as Course[];
          let changed = false;
          const merged = list.map((c) => {
            if (c.location) return c;
            const def = DEFAULT_TIMETABLE.find(
              (d) => d.name === c.name && d.day === c.day && d.start === c.start && d.end === c.end && d.parity === c.parity
            );
            if (def && def.location) {
              changed = true;
              return { ...c, location: def.location };
            }
            return c;
          });
          if (changed) {
            localStorage.setItem(TT_KEY, JSON.stringify(merged));
            setCourses(merged);
          }
        }
      } catch {
        /* 忽略损坏数据 */
      }
      localStorage.setItem(TT_SEED_KEY, "2");
    }
  }, [setCourses]);

  const dates = useMemo(() => weekDates(week), [week]);
  const active = useMemo(() => courses.filter((c) => courseActive(c, week)), [courses, week]);

  const today = new Date();
  const todayInView = dates.some((d) => d.toDateString() === today.toDateString());
  const weekTitle = `第 ${week} 教学周 · ${dates[0].getMonth() + 1}月${dates[0].getDate()}日 - ${dates[6].getMonth() + 1}月${dates[6].getDate()}日${todayInView ? " · 今天" + WEEK_CN[today.getDay()] : ""}`;

  /* 网格：occupied 用于空占位 */
  const { blocks, occupied } = useMemo(() => {
    const occ = Array.from({ length: 7 }, () => Array(PERIOD_COUNT).fill(false));
    const byDay = new Map<number, Map<number, Course[]>>();
    active.forEach((c) => {
      if (!byDay.has(c.day)) byDay.set(c.day, new Map());
      const starts = byDay.get(c.day)!;
      if (!starts.has(c.start)) starts.set(c.start, []);
      starts.get(c.start)!.push(c);
    });
    const blk: { day: number; start: number; list: Course[]; maxEnd: number }[] = [];
    byDay.forEach((starts, day) => {
      [...starts.keys()].sort((a, b) => a - b).forEach((start) => {
        const list = starts.get(start)!;
        const maxEnd = Math.max(...list.map((c) => c.end));
        for (let k = start; k <= maxEnd; k++) occ[day][k - 1] = true;
        blk.push({ day, start, list, maxEnd });
      });
    });
    return { blocks: blk, occupied: occ };
  }, [active]);

  const save = (list: Course[]) => {
    setCourses(list);
    setModal(null);
  };

  const openAdd = (day: number, start: number) => {
    setNewName("");
    setNewLoc("");
    setModal({ day, start, mode: "add" });
  };

  const openCell = (day: number, start: number) => {
    const block = courses.filter((c) => c.day === day && c.start === start);
    if (block.length === 1) {
      setEditName(block[0].name);
      setEditLoc(block[0].location);
      setModal({ day, start, mode: "edit" });
    } else {
      setModal({ day, start, mode: "list" });
    }
  };

  const confirmAdd = () => {
    if (!newName.trim()) return;
    const list = [...courses, { name: newName.trim(), location: newLoc.trim(), day: modal!.day, start: modal!.start, end: modal!.start, weeks: "", parity: "" } as Course];
    save(list);
  };

  const confirmEdit = () => {
    if (!editName.trim() || !modal) return;
    const list = courses.map((c) => (c.day === modal.day && c.start === modal.start ? { ...c, name: editName.trim(), location: editLoc.trim() } : c));
    save(list);
  };

  const removeCourse = (c: Course) => {
    const list = courses.filter((x) => x !== c);
    save(list);
  };

  const blockForModal = modal ? courses.filter((c) => c.day === modal.day && c.start === modal.start) : [];

  return (
    <>
      <div className="page-title">大学课程表</div>
      <div className="page-desc">课表按教学周与日期对应，可切换周次；点击格子添加 / 编辑课程</div>
      <div className="card">
        <div className="week-nav">
          <button className="cal-nav" onClick={() => setWeek((w) => Math.max(1, w - 1))}>
            ‹
          </button>
          <div className="week-title">{weekTitle}</div>
          <button className="cal-nav" onClick={() => setWeek((w) => w + 1)}>
            ›
          </button>
          <button className="btn-today" onClick={() => setWeek(currentWeek())}>
            本周
          </button>
        </div>
        <div className="timetable-wrap">
          <div className="tt-grid">
            <div className="tt-corner">节次</div>
            {DAYS.map((name, i) => (
              <div
                key={i}
                className={"tt-head" + (todayInView && dates[i].toDateString() === today.toDateString() ? " today-col" : "")}
              >
                {name}
                <span className="week-date">{fmtMD(dates[i])}</span>
              </div>
            ))}
            {Array.from({ length: PERIOD_COUNT }, (_, i) => i + 1).map((p) => (
              <div key={p} className="tt-period" style={{ gridColumn: 1, gridRow: p + 1 }}>
                <span className="p-num">第{p}节</span>
                <span className="p-time">{PERIOD_TIMES[p - 1][0]}-{PERIOD_TIMES[p - 1][1]}</span>
              </div>
            ))}
            {blocks.map((b, i) => (
              <div key={i} className="tt-cell" style={{ gridColumn: b.day + 2, gridRow: `${b.start + 1} / ${b.maxEnd + 2}` }}>
                <div className="cell filled" style={{ background: COLORS[(b.day + b.start) % COLORS.length] }} onClick={() => openCell(b.day, b.start)}>
                  {b.list.map((c, j) => (
                    <div key={j} className="course-stack">
                      <div className="course-name">
                        {c.name}
                        {c.parity ? `（${c.parity}周）` : ""}
                      </div>
                      <div className="course-info">{[c.weeks, c.location].filter(Boolean).join(" · ")}</div>
                      {j < b.list.length - 1 && <div className="course-sep" />}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {occupied.map((cols, day) =>
              cols.map((used, p) =>
                used ? null : (
                  <div key={`${day}-${p}`} className="tt-cell" style={{ gridColumn: day + 2, gridRow: p + 2 }}>
                    <div className="cell empty" onClick={() => openAdd(day, p + 1)}>
                      ＋
                    </div>
                  </div>
                )
              )
            )}
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal-mask" onClick={(e) => e.target === e.currentTarget && setModal(null)}>
          <div className="modal">
            {modal.mode === "add" && (
              <>
                <h3>添加课程</h3>
                <div className="field">
                  <label>课程名称</label>
                  <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} autoFocus />
                </div>
                <div className="field">
                  <label>上课地点（可选）</label>
                  <input type="text" value={newLoc} onChange={(e) => setNewLoc(e.target.value)} />
                </div>
                <div className="modal-actions">
                  <button className="cancel" onClick={() => setModal(null)}>
                    取消
                  </button>
                  <button className="ok" onClick={confirmAdd}>
                    保存
                  </button>
                </div>
              </>
            )}
            {modal.mode === "edit" && (
              <>
                <h3>编辑课程</h3>
                <div className="field">
                  <label>课程名称</label>
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} autoFocus />
                </div>
                <div className="field">
                  <label>上课地点（可选）</label>
                  <input type="text" value={editLoc} onChange={(e) => setEditLoc(e.target.value)} />
                </div>
                <div className="modal-actions">
                  <button className="cancel" onClick={() => setModal(null)}>
                    取消
                  </button>
                  <button className="danger" onClick={() => removeCourse(blockForModal[0])}>
                    删除
                  </button>
                  <button className="ok" onClick={confirmEdit}>
                    保存
                  </button>
                </div>
              </>
            )}
            {modal.mode === "list" && (
              <>
                <h3>该时段课程</h3>
                <div className="course-edit-list">
                  {blockForModal.map((c, i) => (
                    <div key={i} className="course-edit-item">
                      <div>
                        <div>
                          {c.name}
                          {c.parity ? `（${c.parity}周）` : ""}
                        </div>
                        <div className="course-info">{[c.weeks, c.location].filter(Boolean).join(" · ")}</div>
                      </div>
                      <button className="del" onClick={() => removeCourse(c)}>
                        删除
                      </button>
                    </div>
                  ))}
                </div>
                <div className="modal-actions">
                  <button className="cancel" onClick={() => setModal(null)}>
                    关闭
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
