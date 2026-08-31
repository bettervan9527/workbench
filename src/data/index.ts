import type { Course, Grade, EventItem } from "../types";

/** 重大事件（倒计时 + 日历格子角标） */
export const EVENTS: EventItem[] = [
  { name: "NCRE 计算机二级考试", date: "2026-09-19", note: "已报名 · 9月19-21日", cls: "" },
  { name: "CMC 报名截止", date: "2026-10-19", note: "以学校为单位报名", cls: "warn" },
  { name: "CMC 数学竞赛初赛", date: "2026-11-14", note: "9:00-11:30 · 高等数学", cls: "cmc" },
];

/** 成绩种子数据（从《河南大学樊高运成绩档案表.pdf》导入，绩点 = 学分绩点 ÷ 学分） */
export const DEFAULT_GRADES: Grade[] = [
  { term: "2025-2026第一学期", name: "思想道德与法治", score: "B+", gpa: "3.53" },
  { term: "2025-2026第一学期", name: "大学英语读写译", score: "A-", gpa: "3.86" },
  { term: "2025-2026第一学期", name: "大学英语视听说", score: "B-", gpa: "2.82" },
  { term: "2025-2026第一学期", name: "大学体育（一）", score: "B-", gpa: "2.74" },
  { term: "2025-2026第一学期", name: "高等数学B（一）", score: "A-", gpa: "3.78" },
  { term: "2025-2026第一学期", name: "线性代数A", score: "A-", gpa: "3.74" },
  { term: "2025-2026第一学期", name: "普通物理学", score: "B+", gpa: "3.45" },
  { term: "2025-2026第一学期", name: "普通物理实验", score: "A", gpa: "4.0" },
  { term: "2025-2026第一学期", name: "无机化学A（一）", score: "B", gpa: "3.1" },
  { term: "2025-2026第一学期", name: "无机化学实验A(一)", score: "A-", gpa: "3.79" },
  { term: "2025-2026第一学期", name: "劳动教育（一）", score: "A-", gpa: "3.86" },
  { term: "2025-2026第一学期", name: "化学实验室安全教育", score: "A", gpa: "4.0" },
  { term: "2025-2026第一学期", name: "大学生职业生涯规划", score: "A", gpa: "4.0" },
  { term: "2025-2026第一学期", name: "逆境与成长", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "马克思主义基本原理概论", score: "B", gpa: "3.15" },
  { term: "2025-2026第二学期", name: "形势与政策", score: "A-", gpa: "3.86" },
  { term: "2025-2026第二学期", name: "学术英语", score: "B+", gpa: "3.38" },
  { term: "2025-2026第二学期", name: "大学体育（二）", score: "A-", gpa: "3.74" },
  { term: "2025-2026第二学期", name: "人工智能基础与应用", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "高等数学B（二）", score: "B+", gpa: "3.38" },
  { term: "2025-2026第二学期", name: "概率论与数理统计A", score: "A-", gpa: "3.78" },
  { term: "2025-2026第二学期", name: "无机化学实验A（二）", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "分析化学实验B", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "分析化学", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "无机化学A（二）", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "中华民族共同体概论", score: "B+", gpa: "3.38" },
  { term: "2025-2026第二学期", name: "新工科大学英语", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "莎士比亚在近现代中国", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "电影中的社会学", score: "A", gpa: "4.0" },
  { term: "2025-2026第二学期", name: "日语与日本文化", score: "A", gpa: "4.0" },
];

/** 大二（2026-2027 第一学期）默认课表，day: 0=周一 ... 6=周日 */
export const DEFAULT_TIMETABLE: Course[] = [
  { name: "中国近现代史纲要", location: "友兰南B座405", day: 2, start: 3, end: 5, weeks: "1-18周", parity: "" },
  { name: "习近平新时代中国特色社会主义思想概论", location: "友兰南B座204", day: 4, start: 6, end: 8, weeks: "1-18周", parity: "" },
  { name: "大学体育（三）", location: "", day: 2, start: 1, end: 2, weeks: "1-18周", parity: "" },
  { name: "有机化学A（一）", location: "友兰北B座402", day: 1, start: 3, end: 4, weeks: "1-18周", parity: "" },
  { name: "有机化学A（一）", location: "友兰南C座311", day: 3, start: 1, end: 2, weeks: "1-18周", parity: "单" },
  { name: "物理化学A（一）", location: "友兰北B座404", day: 1, start: 1, end: 2, weeks: "1-18周", parity: "" },
  { name: "物理化学A（一）", location: "友兰南C座311", day: 3, start: 1, end: 2, weeks: "1-18周", parity: "双" },
  { name: "仪器分析", location: "九章南B座402", day: 3, start: 3, end: 4, weeks: "1-18周", parity: "" },
  { name: "仪器分析实验A", location: "", day: 5, start: 6, end: 8, weeks: "2-13周", parity: "" },
  { name: "有机化学实验A(一)", location: "", day: 0, start: 6, end: 8, weeks: "2-16周", parity: "" },
  { name: "学科前沿讲座", location: "友兰北B座302", day: 2, start: 7, end: 8, weeks: "1-9周", parity: "" },
  { name: "化学软件与信息学", location: "九章南B座407", day: 0, start: 1, end: 4, weeks: "1-9周", parity: "" },
  { name: "世界经典影片赏析", location: "友兰北B座308", day: 1, start: 9, end: 10, weeks: "1-18周", parity: "" },
];

export const TERM_OPTIONS = [
  "2025-2026第一学期",
  "2025-2026第二学期",
  "2026-2027第一学期",
  "2026-2027第二学期",
  "2027-2028第一学期",
  "2027-2028第二学期",
];
