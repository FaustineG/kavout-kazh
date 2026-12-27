import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { getStats } from './stats';

const actions = [
    { action_id: 2, cat_id: 1, cat_name: "Pignouf", "where_from": "out", "where_to": "in", timestamp: "2026-03-03T08:00:00" },
    { action_id: 3, cat_id: 1, cat_name: "Pignouf", "where_from": "in", "where_to": "out", timestamp: "2026-03-03T14:00:00" },
]

describe('stats', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    test('should calculate correct in/out for today', () => {
        const date = new Date("2026-03-03T18:00")
        vi.setSystemTime(date)
        expect(getStats(actions)).toEqual({ in: 6 * 60, out: 12 * 60 })
    })

    test('should not calculate if nothing', () => {
        expect(getStats([])).toEqual(null)
    })
},)