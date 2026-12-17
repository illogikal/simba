/**
 * The date arithmetic behind the DatePicker (src/lib/calendar.ts): plain `YYYY-MM-DD` days,
 * month steps, and the weeks a calendar draws. Everything is UTC inside, so none of it moves
 * a day across a daylight-saving change.
 */
import { describe, expect, test } from "bun:test";
import {
	addDays,
	addMonths,
	daysBetween,
	firstDayOfWeek,
	monthName,
	monthWeeks,
	parseDay,
	shortDay,
	toDay,
	todayDay,
	weekdayNames,
} from "../src/lib/calendar";

describe("days", () => {
	test("a day is read, and a day that never happened is not", () => {
		expect(toDay(parseDay("2027-03-10") as Date)).toBe("2027-03-10");
		expect(parseDay("2027-02-31")).toBe(null);
		expect(parseDay("2027-13-01")).toBe(null);
		expect(parseDay("tomorrow")).toBe(null);
		expect(parseDay("")).toBe(null);
	});

	test("a day is the local one, not whichever day it is in UTC", () => {
		// 23:30 on the 16th in a zone ahead of UTC is still the 16th
		expect(todayDay(new Date(2026, 11, 16, 23, 30))).toBe("2026-12-16");
		expect(todayDay(new Date(2026, 11, 16, 0, 30))).toBe("2026-12-16");
	});

	test("days step and count without a daylight-saving change moving them", () => {
		// the clocks go forward in Europe on 2027-03-28
		const before = parseDay("2027-03-27") as Date;
		expect(toDay(addDays(before, 1))).toBe("2027-03-28");
		expect(toDay(addDays(before, 2))).toBe("2027-03-29");
		expect(daysBetween(before, parseDay("2027-04-03") as Date)).toBe(7);
	});

	test("a month step keeps the day, or lands on the last one a shorter month has", () => {
		expect(toDay(addMonths(parseDay("2027-01-31") as Date, 1))).toBe("2027-02-28");
		expect(toDay(addMonths(parseDay("2027-03-15") as Date, -1))).toBe("2027-02-15");
		expect(toDay(addMonths(parseDay("2027-12-15") as Date, 1))).toBe("2028-01-15");
	});
});

describe("the weeks a calendar draws", () => {
	test("always six weeks of seven days, whole weeks at both ends", () => {
		const weeks = monthWeeks(parseDay("2027-03-01") as Date, 1);
		expect(weeks.length).toBe(6);
		expect(weeks.every((week) => week.length === 7)).toBe(true);
		// March 2027 starts on a Monday, so a Monday-first calendar starts on the 1st
		expect(weeks[0]?.[0]?.iso).toBe("2027-03-01");
		expect(weeks[0]?.[0]?.outside).toBe(false);
		// and runs into April at the end
		expect(weeks[5]?.[6]?.outside).toBe(true);
	});

	test("the week's first day decides where the month is laid", () => {
		const sunday = monthWeeks(parseDay("2027-03-01") as Date, 0);
		expect(sunday[0]?.[0]?.iso).toBe("2027-02-28");
		expect(sunday[0]?.[0]?.outside).toBe(true);
		expect(sunday[0]?.[1]?.iso).toBe("2027-03-01");
	});

	test("which day a week starts on comes from the language", () => {
		expect(firstDayOfWeek("en-GB")).toBe(1);
		expect(firstDayOfWeek("de")).toBe(1);
		expect(firstDayOfWeek("en-US")).toBe(0);
		// nonsense falls back rather than throwing
		expect([0, 1]).toContain(firstDayOfWeek("not a language"));
	});
});

describe("names", () => {
	test("the weekdays come out in the order the calendar draws them", () => {
		const monday = weekdayNames("en-GB", 1);
		expect(monday.length).toBe(7);
		expect(monday[0]?.long).toBe("Monday");
		expect(monday[6]?.long).toBe("Sunday");
		expect(weekdayNames("en-US", 0)[0]?.long).toBe("Sunday");
		expect(weekdayNames("de", 1)[0]?.long).toBe("Montag");
	});

	test("the month and the day are written in the reader's own language", () => {
		const day = parseDay("2027-03-10") as Date;
		expect(monthName(day, "en-GB")).toBe("March 2027");
		expect(monthName(day, "de")).toBe("März 2027");
		expect(shortDay(day, "en-GB")).toBe("10/03/2027");
		expect(shortDay(day, "en-US")).toBe("3/10/27");
	});
});
