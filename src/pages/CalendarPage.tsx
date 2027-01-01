import { useMemo, useState } from "react";
import type { CalendarData } from "../types";
import { EVENTS } from "../data";
import { useCalendar, useTimetableStore } from "../store";
import {
  COLORS,
  PERIOD_TIMES,
  WEEK_CN,
  courseActive,
  dateToKey,
  dateKey,
  getTermWeek,
  parseKey,
  todayKey,
} from "../lib/date";

/* ---------- 倒计时卡片 ---------- */
function Countdown() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return (
    <div className="countdown-wrap">
      {EVENTS.map((ev) => {
        const d = parseKey(ev.date);
        const diff = Math.round((d.getTime() - today.getTime()) / 86400000);
        let numHtml;
        if (diff > 0) numHtml = `${diff} 天`;
        else if (diff === 0) numHtml = "今天！";
        else numHtml = "已结束";
        return (
          <div key={ev.date} className={"countdown-card " + ev.cls}>
            <div className="cd-name">{ev.name}</div>
            <div className="cd-num">{numHtml}</div>
            <div className="cd-date">
              {d.getFullYear()}年{d.getMonth() + 1}月{d.getDate()}日 · {ev.note}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 当天课程（选中日期） ---------- */
function DayCourses({ selectedDate }: { selectedDate: string }) {
  const [courses] = useTimetableStore();
  const items = useMemo(() => {
    const date = parseKey(selectedDate);
    const week = getTermWeek(date);
    if (week < 1) return null; // 未开学
    const dayIdx = (date.getDay() + 6) % 7;
    const list = courses
      .filter((c) => c.day === dayIdx && courseActive(c, week))
      .sort((a, b) => a.start - b.start);
    return { week, dayIdx, list };
  }, [courses, selectedDate]);

  if (!items) return <div className="day-courses-empty">未开学，暂无课程</div>;
  if (!items.list.length) return <div className="day-courses-empty">当天无课程</div>;
  return (
    <>
      {items.list.map((c, i) => {
        const range = c.end > c.start ? `${c.start}-${c.end}` : String(c.start);
        const time = `${PERIOD_TIMES[c.start - 1]?.[0] || ""}${c.end > c.start ? " - " + (PERIOD_TIMES[c.end - 1]?.[0] || "") : ""}`;
        return (
          <div key={i} className="course-chip" style={{ background: COLORS[(c.day + c.start) % COLORS.length] }}>
            <span className="c-time">
              第{range}节
              <br />
              {time}
            </span>
            <span className="c-name">
              {c.name}
              {c.parity ? `（${c.parity}周）` : ""}
            </span>
            {c.location && <span className="c-loc">{c.location}</span>}
          </div>
        );
      })}
    </>
  );
}

/* ---------- 月历 ---------- */
interface CalProps {
  viewYear: number;
  viewMonth: number;
  selectedDate: string;
  events: CalendarData;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onSelect: (key: string) => void;
}

function MonthCalendar({ viewYear, viewMonth, selectedDate, events, onPrev, onNext, onToday, onSelect }: CalProps) {
  const tk = todayKey();
  const cells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth - 1, 1);
    const startWeekday = firstDay.getDay();
    const daysInMonth = new Date(viewYear, viewMonth, 0).getDate();
    const total = Math.ceil((startWeekday + daysInMonth) / 7) * 7;
    const arr: { key: string; day: number; other: boolean }[] = [];
    for (let i = 0; i < total; i++) {
      const d = new Date(viewYear, viewMonth - 1, i - startWeekday + 1);
      arr.push({ key: dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate()), day: d.getDate(), other: d.getMonth() + 1 !== viewMonth });
    }
    return arr;
  }, [viewYear, viewMonth]);

  const date = parseKey(selectedDate);
  const week = getTermWeek(date);
  const weekLabel = week >= 1 ? `第 ${week} 教学周` : "假期（未开学）";

  return (
    <div className="card cal-panel">
      <div className="cal-toolbar">
        <button className="cal-nav" onClick={onPrev}>
          ‹
        </button>
        <div className="cal-title">
          {viewYear} 年 {viewMonth} 月
        </div>
        <button className="cal-nav" onClick={onNext}>
          ›
        </button>
        <button className="btn-today" onClick={onToday}>
          今天
        </button>
      </div>
      <div className="cal-selected">
        {date.getFullYear()}年{date.getMonth() + 1}月{date.getDate()}日 {WEEK_CN[date.getDay()]} · {weekLabel}
      </div>
      <div className="cal-week">
        {["日", "一", "二", "三", "四", "五", "六"].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      <div className="cal-grid">
        {cells.map((c) => (
          <div
            key={c.key}
            className={
              "cal-day" +
              (c.other ? " other" : "") +
              (c.key === tk ? " today" : "") +
              (c.key === selectedDate ? " selected" : "") +
              (EVENTS.some((e) => e.date === c.key) ? " event-mark" : "")
            }
            onClick={() => !c.other && onSelect(c.key)}
          >
            {c.day}
            {events[c.key]?.length ? <span className="dot" /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 页面 ---------- */
export default function CalendarPage() {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth() + 1);
  const [selectedDate, setSelectedDate] = useState(todayKey());
  const [events, setEvents] = useCalendar();

  const goPrev = () => {
    let y = viewYear;
    let m = viewMonth - 1;
    if (m < 1) {
      m = 12;
      y--;
    }
    setViewYear(y);
    setViewMonth(m);
  };
  const goNext = () => {
    let y = viewYear;
    let m = viewMonth + 1;
    if (m > 12) {
      m = 1;
      y++;
    }
    setViewYear(y);
    setViewMonth(m);
  };
  const goToday = () => {
    const t = new Date();
    setViewYear(t.getFullYear());
    setViewMonth(t.getMonth() + 1);
    setSelectedDate(dateToKey(t));
  };

  const isToday = selectedDate === todayKey();
  const items = events[selectedDate] || [];
  const remind = isToday && items.length;

  const addEvent = () => {
    const input = document.getElementById("event-input") as HTMLInputElement | null;
    const text = input?.value.trim();
    if (!text) return;
    const next = { ...events };
    if (!next[selectedDate]) next[selectedDate] = [];
    next[selectedDate].push(text);
    setEvents(next);
    if (input) input.value = "";
  };

  const removeEvent = (idx: number) => {
    const next = { ...events };
    const list = [...(next[selectedDate] || [])];
    list.splice(idx, 1);
    if (list.length) next[selectedDate] = list;
    else delete next[selectedDate];
    setEvents(next);
  };

  return (
    <>
      <div className="page-head-row">
        <div>
          <div className="page-title">日历日程</div>
          <div className="page-desc">已同步 2026-2027（1）5 门期末考试与每日复习安排，点击日期查看详情</div>
        </div>
        <a className="review-pack-cta" href="/review-2027-01-02/">
          <span className="rpc-ico">📦</span>
          <span className="rpc-text">
            <strong>1月2日 手机复习包</strong>
            <small>日程图 · 有机刷题网 · 物化/习概 PDF</small>
          </span>
          <span className="rpc-arrow">进入 →</span>
        </a>
      </div>
      <Countdown />
      <div className="cal-layout">
        <MonthCalendar
          viewYear={viewYear}
          viewMonth={viewMonth}
          selectedDate={selectedDate}
          events={events}
          onPrev={goPrev}
          onNext={goNext}
          onToday={goToday}
          onSelect={setSelectedDate}
        />
        <div className="card cal-panel">
          <h3>
            <span className="dot" />
            {isToday ? "今日安排" : `${selectedDate} 安排`}
          </h3>
          <div className="day-courses">
            <DayCourses selectedDate={selectedDate} />
          </div>
          {remind && <div className="cal-remind">今日有 {items.length} 项安排，记得按时完成。</div>}
          <ul className="event-list">
            {!items.length && <li style={{ color: "var(--muted)" }}>暂无安排</li>}
            {items.map((text, idx) => (
              <li key={idx}>
                {text}
                <button className="del" title="删除" onClick={() => removeEvent(idx)}>
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <div className="add-form" style={{ marginTop: 14 }}>
            <input
              type="text"
              id="event-input"
              placeholder="添加安排，如：14:00 课题组组会"
              onKeyDown={(e) => e.key === "Enter" && addEvent()}
            />
            <button onClick={addEvent}>＋</button>
          </div>
        </div>
      </div>
    </>
  );
}
