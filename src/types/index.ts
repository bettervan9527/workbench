// 全局类型定义

/** 课程（大学课程表）day: 0=周一 ... 6=周日；start/end 为节次（1-10） */
export interface Course {
  name: string;
  location: string;
  day: number;
  start: number;
  end: number;
  weeks: string; // 如 "1-18周" / ""
  parity: "" | "单" | "双";
}

/** 成绩记录 */
export interface Grade {
  term: string;
  name: string;
  score: string;
  gpa: string;
}

/** 日历安排：key = "YYYY-MM-DD" */
export type CalendarData = Record<string, string[]>;

/** 重大事件（倒计时 + 日历角标） */
export interface EventItem {
  name: string;
  date: string; // "YYYY-MM-DD"
  note: string;
  cls: "" | "warn" | "cmc";
}

/** 左侧导航面板标识 */
export type PanelId = "calendar" | "schedule" | "exams" | "python" | "profile" | "goals" | "skills";

/** 计算机二级 Python 选择题 */
export interface PythonChoice {
  id: string;
  cat: string; // 章节
  public?: boolean; // 是否公共基础知识
  q: string;
  options: string[];
  ans: number; // 正确选项下标 0-3
  explain: string;
}

/** 计算机二级 Python 操作题 */
export interface PythonProblem {
  id: string;
  level: "基本操作" | "简单应用" | "综合应用";
  title: string;
  desc: string;
  code: string;
  answer: string;
}

/** Python 训练进度（localStorage） */
export interface PythonProgress {
  answered: Record<string, number>; // 题目 id -> 作答选项下标
  exams: { date: string; score: number; total: number }[];
}
