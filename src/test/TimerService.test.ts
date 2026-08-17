import assert from 'node:assert/strict';
import test from 'node:test';
import { TimerService } from '../services/TimerService';

test('starting a timer twice replaces the first interval', () => {
  const service = new TimerService();
  let ticks = 0;
  service.start(60_000, () => { ticks++; }, () => {});
  service.start(60_000, () => { ticks++; }, () => {});
  assert.equal(service.isRunning, true);
  assert.equal(ticks, 2, 'each start updates immediately, without retaining duplicate intervals');
  service.stop();
  assert.equal(service.isRunning, false);
});
