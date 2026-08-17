import * as vscode from 'vscode';

export type BillooMessage = { type: 'startBreak' } | { type: 'dismiss' } | { type: 'closeTimer' };

export class BillooView implements vscode.Disposable {
  private panel: vscode.WebviewPanel | undefined;
  private onMessageListener: vscode.Disposable | undefined;
  private closeListener: vscode.Disposable | undefined;
  private autoHide: ReturnType<typeof setTimeout> | undefined;
  private intentionalClose = false;
  private onClose: (() => void) | undefined;

  public constructor(private readonly extensionUri: vscode.Uri) {}

  public show(message: string, durationMs: number, soundsEnabled: boolean, onMessage: (message: BillooMessage) => void): void {
    this.closePanel();
    this.panel = vscode.window.createWebviewPanel('billoo.companion', 'Billoo', { viewColumn: vscode.ViewColumn.Beside, preserveFocus: true }, {
      enableScripts: true, localResourceRoots: [vscode.Uri.joinPath(this.extensionUri, 'media')]
    });
    this.panel.webview.html = this.html(this.panel.webview, message, false, soundsEnabled);
    this.onMessageListener = this.panel.webview.onDidReceiveMessage(onMessage);
    this.onClose = () => onMessage({ type: 'dismiss' });
    this.closeListener = this.panel.onDidDispose(() => this.handlePanelClosed());
    this.autoHide = setTimeout(() => onMessage({ type: 'dismiss' }), durationMs);
  }

  public showTimer(remainingMs: number, onMessage: (message: BillooMessage) => void): void {
    if (this.autoHide) { clearTimeout(this.autoHide); this.autoHide = undefined; }
    if (!this.panel) {
      this.panel = vscode.window.createWebviewPanel('billoo.break', 'Billoo Break', { viewColumn: vscode.ViewColumn.Beside, preserveFocus: true }, { enableScripts: true, localResourceRoots: [vscode.Uri.joinPath(this.extensionUri, 'media')] });
      this.onMessageListener = this.panel.webview.onDidReceiveMessage(onMessage);
      this.closeListener = this.panel.onDidDispose(() => this.handlePanelClosed());
    }
    this.onClose = () => onMessage({ type: 'closeTimer' });
    this.panel.webview.html = this.html(this.panel.webview, '', true, false);
    this.updateTimer(remainingMs);
  }

  public updateTimer(remainingMs: number): void { this.panel?.webview.postMessage({ type: 'timer', remainingMs }); }
  public hide(): void { this.closePanel(); }
  public dispose(): void { this.closePanel(); }

  private closePanel(): void {
    if (this.panel) { this.intentionalClose = true; this.panel.dispose(); return; }
    this.cleanupPanel();
  }

  private handlePanelClosed(): void {
    const shouldNotify = !this.intentionalClose;
    const onClose = this.onClose;
    this.cleanupPanel();
    if (shouldNotify) { onClose?.(); }
  }

  private cleanupPanel(): void {
    if (this.autoHide) { clearTimeout(this.autoHide); this.autoHide = undefined; }
    this.onMessageListener?.dispose(); this.onMessageListener = undefined;
    this.closeListener?.dispose(); this.closeListener = undefined;
    this.panel = undefined;
    this.intentionalClose = false;
    this.onClose = undefined;
  }

  private html(webview: vscode.Webview, message: string, timer: boolean, soundsEnabled: boolean): string {
    const css = webview.asWebviewUri(vscode.Uri.joinPath(this.extensionUri, 'media', 'styles', 'billoo.css'));
    const character = webview.asWebviewUri(vscode.Uri.joinPath(this.extensionUri, 'media', 'billoo', 'billoo.png'));
    const nonce = String(Date.now());
    const body = timer
      ? `<main class="card timer-card"><img class="billoo-image" src="${character}" alt="Billoo"><p class="eyebrow">YOUR BREAK</p><h1 id="countdown">5:00</h1><p>Step away, stretch, and breathe.</p><button class="secondary" data-action="closeTimer">End break</button></main>`
      : `<main class="card"><img class="billoo-image" src="${character}" alt="Billoo"><p class="eyebrow">BILLOO SAYS</p><p class="message">${this.escapeHtml(message)}</p><div class="actions"><button data-action="startBreak">Take a ${this.breakLabel()} break</button><button class="secondary" data-action="dismiss">Dismiss</button></div></main>`;
    const sound = soundsEnabled ? "try{const c=new AudioContext(),o=c.createOscillator(),g=c.createGain();o.frequency.value=660;g.gain.setValueAtTime(.035,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.35);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.35)}catch(e){}" : '';
    return `<!doctype html><html><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${webview.cspSource}; style-src ${webview.cspSource}; script-src 'nonce-${nonce}';"><link rel="stylesheet" href="${css}"></head><body>${body}<script nonce="${nonce}">const vscode=acquireVsCodeApi();${sound};document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>vscode.postMessage({type:b.dataset.action})));window.addEventListener('message',e=>{if(e.data.type==='timer'){const s=Math.ceil(e.data.remainingMs/1000);document.getElementById('countdown').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}});</script></body></html>`;
  }
  private breakLabel(): string { return `${vscode.workspace.getConfiguration('billoo').get<number>('breakDuration', 5)}-minute`; }
  private escapeHtml(value: string): string { return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]!)); }
}
