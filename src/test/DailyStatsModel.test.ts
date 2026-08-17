import assert from 'node:assert/strict';
import test from 'node:test';
import { emptyDailyStats } from '../models/DailyStatsModel';

test('daily statistics begin with zeroed, local values', () => {
  assert.deepEqual(emptyDailyStats('2026-08-17'), {
    date: '2026-08-17',
    codingMs: 0,
    breakMs: 0,
    completedBreaks: 0
  });
});
