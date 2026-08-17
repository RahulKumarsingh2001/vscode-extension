export interface DailyStats {
  date: string;
  codingMs: number;
  breakMs: number;
  completedBreaks: number;
}

export const emptyDailyStats = (date: string): DailyStats => ({ date, codingMs: 0, breakMs: 0, completedBreaks: 0 });
