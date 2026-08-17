export class TimerService {
  private handle: ReturnType<typeof setInterval> | undefined;
  private startedAt = 0;

  public start(durationMs: number, onTick: (remainingMs: number) => void, onComplete: () => void): void {
    this.stop();
    this.startedAt = Date.now();
    const update = () => {
      const remaining = Math.max(0, durationMs - (Date.now() - this.startedAt));
      onTick(remaining);
      if (remaining === 0) { this.stop(); onComplete(); }
    };
    update();
    this.handle = setInterval(update, 1_000);
  }

  public stop(): void { if (this.handle) { clearInterval(this.handle); this.handle = undefined; } }
  public get isRunning(): boolean { return this.handle !== undefined; }
  public dispose(): void { this.stop(); }
}
