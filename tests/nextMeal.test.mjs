import assert from 'node:assert/strict'
import { test } from 'node:test'
import { nextMeal } from '../src/features/management/nextMeal.ts'

test('the next meal uses Sao Paulo service hours and skips the weekend', () => {
  assert.deepEqual(nextMeal(new Date('2026-12-04T16:29:00Z')), { date: '2026-12-04', mealType: 'Lunch' })
  assert.deepEqual(nextMeal(new Date('2026-12-04T16:30:00Z')), { date: '2026-12-04', mealType: 'Dinner' })
  assert.deepEqual(nextMeal(new Date('2026-12-04T23:00:00Z')), { date: '2026-12-07', mealType: 'Lunch' })
  assert.deepEqual(nextMeal(new Date('2026-12-06T03:00:00Z')), { date: '2026-12-07', mealType: 'Lunch' })
  assert.deepEqual(nextMeal(new Date('2026-12-07T23:00:00Z')), { date: '2026-12-08', mealType: 'Lunch' })
})
