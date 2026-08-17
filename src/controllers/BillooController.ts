import * as vscode from 'vscode';
import { SessionModel } from '../models/SessionModel';
import { SettingsModel } from '../models/SettingsModel';
import { TimerService } from '../services/TimerService';
import { StatsService } from '../services/StatsService';
import { BillooMessage, BillooView } from '../views/BillooView';
import { BillooDockedView } from '../views/BillooDockedView';
import { TimerController } from './TimerController';

const MESSAGES = {
  friendly: {
    general: ["Hey! You've been coding for a while. How about taking a short break?", "Nice work! Time for a quick reset?"],
    stretch: ["A quick stretch can make your next coding sprint feel better.", "Shoulders down, arms up—take a small stretch break."],
    hydration: ["Your code can wait while you take a sip of water.", "A glass of water is a great tiny reset."],
    eyes: ["Give your eyes a break—look away from the screen for a moment.", "Try the 20-20-20 rule: look into the distance for 20 seconds."]
  },
  motivating: {
    general: ["Great focus! Recharge now, then come back even stronger.", "You've earned a short break. Your next idea may arrive away from the keyboard."],
    stretch: ["Strong developers stretch too. Take 5, then build on.", "Reset your posture and power up for the next task."],
    hydration: ["Hydrate, refocus, ship great work.", "Small break, big momentum—have some water."],
    eyes: ["Protect your focus: give your eyes a moment off-screen.", "Rest your eyes now and return with a clearer view."]
  },
  calm: {
    general: ["You've been here a while. A quiet five minutes may help.", "Pause gently. Your work will be here when you return."],
    stretch: ["Take a slow breath and loosen your shoulders.", "A gentle stretch can reset your body and attention."],
    hydration: ["A sip of water and a breath—no rush.", "Take a quiet moment to hydrate."],
    eyes: ["Let your eyes rest on something farther away.", "A short gaze away from the screen can feel refreshing."]
  }
} as const;

export class BillooController implements vscode.Disposable {
  private readonly reminderTimer = new TimerService();
  private readonly session = new SessionModel();
  private readonly timerController: TimerController;
  private statusBar: vscode.StatusBarItem;
  private messageIndex = 0;
  private reminderRemainingMs = 0;
  private reminderVisible = false;
  private workSegmentStartedAt = 0;

  public constructor(
    private readonly settings: SettingsModel,
    private readonly view: BillooView,
    private readonly dockedView: BillooDockedView,
    private readonly stats: StatsService,
    private readonly developmentReminderIntervalMs?: number
  ) {
    this.timerController = new TimerController(settings, view, () => this.resetReminder(), stats, remaining => {
      this.statusBar.text = `$(clock) Billoo break: ${this.formatClock(remaining)}`;
      this.statusBar.tooltip = 'Billoo break timer — click to end your break.';
      this.statusBar.command = 'billoo.stopBreak';
    });
    this.statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    this.statusBar.command = 'billoo.show';
    this.statusBar.show();
  }

  public start(): void { this.resetReminder(); }
  public resetReminder(): void {
    const { reminderIntervalMs } = this.settings.read();
    const intervalMs = this.developmentReminderIntervalMs ?? reminderIntervalMs;
    this.session.start();
    this.workSegmentStartedAt = Date.now();
    this.reminderVisible = false;
    this.reminderRemainingMs = intervalMs;
    this.startReminder(intervalMs);
  }

  public setWindowFocused(focused: boolean): void {
    if (this.timerController.isRunning || this.reminderVisible) { return; }
    if (!focused && this.reminderTimer.isRunning) {
      this.recordWorkSegment();
      this.reminderTimer.stop();
      this.statusBar.text = '$(coffee) Billoo: Paused';
      return;
    }
    if (focused && !this.reminderTimer.isRunning && this.reminderRemainingMs > 0) {
      this.workSegmentStartedAt = Date.now();
      this.startReminder(this.reminderRemainingMs);
    }
  }

  private startReminder(durationMs: number): void {
    this.statusBar.text = `$(coffee) Billoo: ${this.formatDuration(durationMs)}`;
    this.statusBar.tooltip = 'Billoo is tracking your coding session. Click to see Billoo.';
    this.reminderTimer.start(durationMs, remaining => {
      this.reminderRemainingMs = remaining;
      this.statusBar.text = `$(coffee) Billoo: ${this.formatDuration(remaining)}`;
    }, () => this.showReminder());
  }

  public showReminder(): void {
    this.reminderTimer.stop();
    this.recordWorkSegment();
    const settings = this.settings.read();
    const messages = [...settings.customMessages, ...MESSAGES[settings.personality][settings.reminderType]];
    const message = messages[this.messageIndex++ % messages.length];
    const startBreakLabel = `Take a ${Math.round(settings.breakDurationMs / 60_000)}-minute break`;
    this.reminderVisible = true;
    this.statusBar.text = '$(coffee) Billoo: Break?';
    this.dockedView.show(message, event => this.handleViewMessage(event));
    if (settings.notificationsEnabled) {
      void vscode.window.showInformationMessage(`Billoo: ${message}`, startBreakLabel, 'Dismiss').then(action => {
        if (action === startBreakLabel) { this.startBreak(); }
        else { this.dismiss(); }
      });
    } else {
      setTimeout(() => this.dismiss(), settings.displayDurationMs);
    }
  }

  public startBreak(): void { this.reminderTimer.stop(); this.reminderVisible = false; this.timerController.start(); }
  public stopBreak(): void { this.timerController.stop(); }
  public dismiss(): void { this.view.hide(); this.dockedView.hide(); this.resetReminder(); }

  public showDailyStats(): void {
    const stats = this.stats.getToday();
    const coding = this.formatStatsDuration(stats.codingMs);
    const breaks = this.formatStatsDuration(stats.breakMs);
    void vscode.window.showInformationMessage(`Billoo today — Coding: ${coding} · Breaks: ${stats.completedBreaks} (${breaks})`);
  }

  private handleViewMessage(event: BillooMessage): void {
    if (event.type === 'startBreak') { this.startBreak(); }
    if (event.type === 'dismiss') { this.dismiss(); }
    this.timerController.handleViewMessage(event);
  }

  private formatDuration(durationMs: number): string {
    return durationMs < 60_000 ? `${Math.ceil(durationMs / 1_000)}s` : `${Math.ceil(durationMs / 60_000)}m`;
  }

  private formatStatsDuration(durationMs: number): string {
    const minutes = Math.floor(durationMs / 60_000);
    return minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes}m`;
  }

  private formatClock(remainingMs: number): string {
    const seconds = Math.ceil(remainingMs / 1_000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  private recordWorkSegment(): void {
    if (!this.workSegmentStartedAt) { return; }
    void this.stats.addCoding(Date.now() - this.workSegmentStartedAt);
    this.workSegmentStartedAt = 0;
  }

  public dispose(): void {
    this.recordWorkSegment(); this.reminderTimer.dispose(); this.timerController.dispose(); this.statusBar.dispose(); this.view.dispose(); this.dockedView.dispose(); this.session.stop();
  }
}
