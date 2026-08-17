import * as vscode from 'vscode';

export interface BillooSettings {
  reminderIntervalMs: number;
  breakDurationMs: number;
  notificationsEnabled: boolean;
  displayDurationMs: number;
  personality: 'friendly' | 'motivating' | 'calm';
  reminderType: 'general' | 'stretch' | 'hydration' | 'eyes';
  customMessages: string[];
  soundsEnabled: boolean;
}

const MINUTE = 60_000;

export class SettingsModel {
  public read(): BillooSettings {
    const config = vscode.workspace.getConfiguration('billoo');
    return {
      reminderIntervalMs: this.minutesToMs(config.get<number>('reminderInterval', 60)),
      breakDurationMs: this.minutesToMs(config.get<number>('breakDuration', 5)),
      notificationsEnabled: config.get<boolean>('enableNotifications', true),
      displayDurationMs: this.secondsToMs(config.get<number>('displayDuration', 18)),
      personality: this.validPersonality(config.get<string>('personality', 'friendly')),
      reminderType: this.validReminderType(config.get<string>('reminderType', 'general')),
      customMessages: config.get<string[]>('customMessages', []).filter(message => typeof message === 'string' && message.trim().length > 0),
      soundsEnabled: config.get<boolean>('enableSounds', false)
    };
  }

  private minutesToMs(value: number): number { return Math.max(1, value) * MINUTE; }
  private secondsToMs(value: number): number { return Math.max(5, value) * 1_000; }
  private validPersonality(value: string): BillooSettings['personality'] { return ['friendly', 'motivating', 'calm'].includes(value) ? value as BillooSettings['personality'] : 'friendly'; }
  private validReminderType(value: string): BillooSettings['reminderType'] { return ['general', 'stretch', 'hydration', 'eyes'].includes(value) ? value as BillooSettings['reminderType'] : 'general'; }
}
