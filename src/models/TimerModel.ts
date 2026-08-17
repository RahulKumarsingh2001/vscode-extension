export type TimerState = 'idle' | 'running' | 'cancelled' | 'completed';

export class TimerModel {
  public state: TimerState = 'idle';
  public remainingMs = 0;
  public readonly durationMs: number;

  public constructor(durationMs: number) { this.durationMs = Math.max(0, durationMs); }
  public start(): void { this.state = 'running'; this.remainingMs = this.durationMs; }
  public tick(elapsedMs: number): void {
    if (this.state !== 'running') { return; }
    this.remainingMs = Math.max(0, this.remainingMs - Math.max(0, elapsedMs));
    if (this.remainingMs === 0) { this.state = 'completed'; }
  }
  public cancel(): void { if (this.state === 'running') { this.state = 'cancelled'; } }
}
