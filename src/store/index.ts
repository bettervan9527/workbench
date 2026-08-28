import type { CalendarData, Course, Grade } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";

// 与旧版单文件工作台保持一致的 localStorage key
export const CAL_KEY = "fgy_workbench_calendar";
export const TT_KEY = "fgy_workbench_timetable_v2";
export const TT_SEED_KEY = "fgy_workbench_timetable_seeded_v2";
export const GRADE_KEY = "fgy_workbench_grades";
export const GRADE_SEED_KEY = "fgy_workbench_grades_seeded_v1";

/** 日历安排 */
export function useCalendar() {
  return useLocalStorage<CalendarData>(CAL_KEY, {});
}

/** 课程表 */
export function useTimetableStore() {
  return useLocalStorage<Course[]>(TT_KEY, []);
}

/** 成绩档案 */
export function useGradesStore() {
  return useLocalStorage<Grade[]>(GRADE_KEY, []);
}
