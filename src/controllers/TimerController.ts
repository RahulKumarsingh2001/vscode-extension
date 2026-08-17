import * as vscode from 'vscode';
import { SettingsModel } from '../models/SettingsModel';
import { TimerService } from '../services/TimerService';
import { StatsService } from '../services/StatsService';
import { BillooMessage, BillooView } from '../views/BillooView';

export class TimerController implements vscode.Disposable {
  private readonly timer = new TimerService();
  private startedAt = 0;

  public constructor(
    private readonly settings: SettingsModel,
    private readonly view: BillooView,
    private readonly resetReminder: () => void,
    private readonly stats: StatsService,
    private readonly onTick: (remainingMs: number) => void
  ) {}

  public start(): void {
    if (this.timer.isRunning) { return; }
    const { breakDurationMs } = this.settings.read();
    this.startedAt = Date.now();
    this.onTick(breakDurationMs);
    this.timer.start(breakDurationMs, remaining => this.onTick(remaining), () => {
      void this.stats.addBreak(Date.now() - this.startedAt, true);
      this.view.hide();
      void vscode.window.showInformationMessage('Billoo: Welcome back! Ready when you are.');
      this.resetReminder();
    });
  }

  public stop(): void {
    if (!this.timer.isRunning) { return; }
    this.timer.stop();
    void this.stats.addBreak(Date.now() - this.startedAt, false);
    this.view.hide();
    this.resetReminder();
  }

  public get isRunning(): boolean { return this.timer.isRunning; }

  public handleViewMessage(message: BillooMessage): void {
    if (message.type === 'closeTimer') { this.stop(); }
  }

  public dispose(): void { this.timer.dispose(); }
}
