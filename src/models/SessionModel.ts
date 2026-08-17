export class SessionModel {
  public isTracking = false;
  public workStartedAt = 0;

  public start(now = Date.now()): void { this.isTracking = true; this.workStartedAt = now; }
  public stop(): void { this.isTracking = false; }
}
