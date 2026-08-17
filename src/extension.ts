import * as vscode from 'vscode';
import { BillooController } from './controllers/BillooController';
import { SettingsModel } from './models/SettingsModel';
import { StatsService } from './services/StatsService';
import { BillooView } from './views/BillooView';
import { BillooDockedView } from './views/BillooDockedView';

export function activate(context: vscode.ExtensionContext): void {
  // Development hosts cycle quickly for hands-on testing; published builds retain the 60-minute setting default.
  const developmentInterval = context.extensionMode === vscode.ExtensionMode.Development ? 30_000 : undefined;
  const dockedView = new BillooDockedView(context.extensionUri);
  const controller = new BillooController(new SettingsModel(), new BillooView(context.extensionUri), dockedView, new StatsService(context.globalState), developmentInterval);
  context.subscriptions.push(controller);
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(BillooDockedView.viewType, dockedView),
    vscode.commands.registerCommand('billoo.startBreak', () => controller.startBreak()),
    vscode.commands.registerCommand('billoo.stopBreak', () => controller.stopBreak()),
    vscode.commands.registerCommand('billoo.show', () => controller.showReminder()),
    vscode.commands.registerCommand('billoo.resetTimer', () => controller.resetReminder()),
    vscode.commands.registerCommand('billoo.showDailyStats', () => controller.showDailyStats()),
    vscode.commands.registerCommand('billoo.dismiss', () => controller.dismiss()),
    vscode.workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration('billoo')) { controller.resetReminder(); }
    }),
    vscode.window.onDidChangeWindowState(state => controller.setWindowFocused(state.focused))
  );
  controller.start();
  if (developmentInterval) {
    const initialReminder = setTimeout(() => controller.showReminder(), 1_000);
    context.subscriptions.push({ dispose: () => clearTimeout(initialReminder) });
  }
}

export function deactivate(): void {}
