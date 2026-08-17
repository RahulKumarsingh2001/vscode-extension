import * as vscode from 'vscode';
import { BillooMessage } from './BillooView';

export class BillooDockedView implements vscode.WebviewViewProvider, vscode.Disposable {
  public static readonly viewType = 'billoo.companionView';
  private view: vscode.WebviewView | undefined;
  private onMessage: ((message: BillooMessage) => void) | undefined;
  private message = 'Billoo is keeping you company.';

  public constructor(private readonly extensionUri: vscode.Uri) {}

  public resolveWebviewView(view: vscode.WebviewView): void {
    this.view = view;
    view.webview.options = { enableScripts: true, enableCommandUris: ['billoo.startBreak', 'billoo.dismiss'], localResourceRoots: [vscode.Uri.joinPath(this.extensionUri, 'media')] };
    view.webview.onDidReceiveMessage(message => this.onMessage?.(message as BillooMessage));
    view.onDidDispose(() => { this.view = undefined; });
    this.render();
  }

  public show(message: string, onMessage: (message: BillooMessage) => void): void {
    this.onMessage = onMessage;
    this.message = message;
    this.render();
    void vscode.commands.executeCommand('workbench.view.extension.billooPanel');
  }

  public hide(): void { this.onMessage = undefined; this.message = 'Billoo is keeping you company.'; this.render(); }
  public dispose(): void { this.view = undefined; this.onMessage = undefined; }

  private render(): void {
    if (!this.view) { return; }
    const webview = this.view.webview;
    const css = webview.asWebviewUri(vscode.Uri.joinPath(this.extensionUri, 'media', 'styles', 'billoo.css'));
    const image = webview.asWebviewUri(vscode.Uri.joinPath(this.extensionUri, 'media', 'billoo', 'billoo.png'));
    const nonce = String(Date.now());
    this.view.webview.html = `<!doctype html><html><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${webview.cspSource}; style-src ${webview.cspSource}; script-src 'nonce-${nonce}';"><link rel="stylesheet" href="${css}"></head><body class="docked"><main class="card"><img class="billoo-image" src="${image}" alt="Billoo"><p class="eyebrow">BILLOO SAYS</p><p class="message">${this.escape(this.message)}</p><div class="actions"><a class="button" href="command:billoo.startBreak">Start break</a><a class="button secondary" href="command:billoo.dismiss">Dismiss</a></div></main><script nonce="${nonce}">const vscode=acquireVsCodeApi();document.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>vscode.postMessage({type:button.dataset.action})));</script></body></html>`;
  }

  private escape(value: string): string { return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]!)); }
}
