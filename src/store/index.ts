import { useEffect } from "react";
import type { CalendarData, Course, Grade } from "../types";
import { DEFAULT_CALENDAR } from "../data";
import { useLocalStorage } from "../hooks/useLocalStorage";

// 与旧版单文件工作台保持一致的 localStorage key
export const CAL_KEY = "fgy_workbench_calendar";
export const CAL_SEED_KEY = "fgy_workbench_cal_seeded_2027_01_v1";
export const TT_KEY = "fgy_workbench_timetable_v2";
export const TT_SEED_KEY = "fgy_workbench_timetable_seeded_v2";
export const GRADE_KEY = "fgy_workbench_grades";
export const GRADE_SEED_KEY = "fgy_workbench_grades_seeded_v1";

/** 日历安排（自动合并 2027-01 期末复习与考试种子数据，不覆盖用户已有安排） */
export function useCalendar() {
  const [events, setEvents] = useLocalStorage<CalendarData>(CAL_KEY, DEFAULT_CALENDAR);

  useEffect(() => {
    try {
      if (localStorage.getItem(CAL_SEED_KEY)) return;
      setEvents((prev) => {
        const merged: CalendarData = { ...prev };
        for (const [k, list] of Object.entries(DEFAULT_CALENDAR)) {
          if (!merged[k] || merged[k].length === 0) {
            merged[k] = [...list];
          }
        }
        return merged;
      });
      localStorage.setItem(CAL_SEED_KEY, "1");
    } catch {
      /* ignore storage errors */
    }
  }, [setEvents]);

  return [events, setEvents] as const;
}

/** 课程表 */
export function useTimetableStore() {
  return useLocalStorage<Course[]>(TT_KEY, []);
}

/** 成绩档案 */
export function useGradesStore() {
  return useLocalStorage<Grade[]>(GRADE_KEY, []);
}
