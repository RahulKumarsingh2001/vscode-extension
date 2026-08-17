import * as vscode from 'vscode';
import { DailyStats, emptyDailyStats } from '../models/DailyStatsModel';

const KEY = 'billoo.dailyStats';

export class StatsService {
  public constructor(private readonly state: vscode.Memento) {}

  public getToday(): DailyStats {
    const date = new Date().toISOString().slice(0, 10);
    const saved = this.state.get<DailyStats>(KEY);
    return saved?.date === date ? saved : emptyDailyStats(date);
  }

  public async addCoding(ms: number): Promise<void> { await this.update(stats => ({ ...stats, codingMs: stats.codingMs + Math.max(0, ms) })); }
  public async addBreak(ms: number, completed: boolean): Promise<void> {
    await this.update(stats => ({ ...stats, breakMs: stats.breakMs + Math.max(0, ms), completedBreaks: stats.completedBreaks + (completed ? 1 : 0) }));
  }

  private async update(transform: (stats: DailyStats) => DailyStats): Promise<void> { await this.state.update(KEY, transform(this.getToday())); }
}
