import assert from 'node:assert/strict';
import test from 'node:test';
import { TimerModel } from '../models/TimerModel';

test('timer initializes and counts down to completion', () => {
  const timer = new TimerModel(5_000);
  timer.start();
  assert.equal(timer.remainingMs, 5_000);
  timer.tick(1_000);
  assert.equal(timer.remainingMs, 4_000);
  timer.tick(4_000);
  assert.equal(timer.remainingMs, 0);
  assert.equal(timer.state, 'completed');
});

test('cancelled timer does not continue counting down', () => {
  const timer = new TimerModel(5_000);
  timer.start();
  timer.cancel();
  timer.tick(5_000);
  assert.equal(timer.remainingMs, 5_000);
  assert.equal(timer.state, 'cancelled');
});
