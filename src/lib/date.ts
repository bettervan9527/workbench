// 日期 / 教学周 / 课程工具函数

export const WEEK_CN = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
export const DAYS = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
export const PERIOD_COUNT = 10;
// 河南大学作息（45 分钟/节，课间 10 分钟，大课间 20 分钟）：[开始, 结束]
export const PERIOD_TIMES: [string, string][] = [
  ["8:30", "9:15"],
  ["9:25", "10:10"],
  ["10:30", "11:15"],
  ["11:25", "12:10"],
  ["14:30", "15:15"],
  ["15:25", "16:10"],
  ["16:30", "17:15"],
  ["17:25", "18:10"],
  ["19:00", "19:45"],
  ["19:55", "20:40"],
];
export const COLORS = ["#4f46e5", "#0ea5e9", "#16a34a", "#d97706", "#dc2626", "#7c3aed", "#0891b2", "#ca8a04", "#be185d", "#4d7c0f"];

/** 教学周起点：2026-08-31（周一），大二第一学期第 1 周 */
export const TERM_START = new Date(2026, 7, 31);

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function dateKey(y: number, m: number, d: number) {
  return `${y}-${pad(m)}-${pad(d)}`;
}

export function dateToKey(date: Date) {
  return dateKey(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

export function todayKey() {
  return dateToKey(new Date());
}

export function parseKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** 计算某日所在教学周（第 1 周为 2026-08-31 所在周）；开学前返回 <=0 */
export function getTermWeek(date: Date) {
  const startMonday = new Date(TERM_START);
  startMonday.setDate(TERM_START.getDate() - ((TERM_START.getDay() + 6) % 7));
  const monday = new Date(date);
  monday.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  const diff = Math.round((monday.getTime() - startMonday.getTime()) / (7 * 24 * 3600 * 1000));
  return diff + 1;
}

export function currentWeek() {
  return Math.max(getTermWeek(new Date()), 1);
}

export function parseWeeks(weeks: string) {
  const m = /(\d+)-(\d+)周/.exec(weeks);
  return m ? { start: +m[1], end: +m[2] } : { start: 1, end: 99 };
}

/** 某课程在第 week 教学周是否上课（周次范围 + 单双周） */
export function courseActive(c: { weeks: string; parity: string }, week: number) {
  const r = parseWeeks(c.weeks);
  if (week < r.start || week > r.end) return false;
  if (c.parity === "单" && week % 2 === 0) return false;
  if (c.parity === "双" && week % 2 === 1) return false;
  return true;
}

/** 第 week 教学周的 7 个日期 */
export function weekDates(week: number) {
  const monday = new Date(TERM_START);
  monday.setDate(TERM_START.getDate() + (week - 1) * 7);
  const arr: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    arr.push(d);
  }
  return arr;
}

export function fmtMD(d: Date) {
  return `${d.getMonth() + 1}/${d.getDate()}`;
}
