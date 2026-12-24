import { describe, expect, test } from "bun:test";
import { createCalendarStore } from "../src/components/calendar/calendar.imba";

/** A calendar on a fixed day, so every test reads the same month whenever it runs. */
function calendar(values: Record<string, unknown> = {}) {
	return createCalendarStore({ today: "2027-03-12", month: "2027-03-01", ...values });
}

describe("the month a calendar draws", () => {
	test("a month is always six weeks, whatever shape it is", () => {
		// The old implementation drew five, and the last days of a long month starting late in
		// the week simply were not there: August 2026 begins on a Saturday and runs to the
		// 31st, which needs a sixth row.
		const store = calendar({ month: "2026-08-01" });
		expect(store.weeks.length).toBe(6);
		const drawn = store.weeks.flat().map((day) => day.iso);
		expect(drawn).toContain("2026-08-31");
		expect(drawn.length).toBe(42);
	});

	test("the days either side of the month are there, and marked as outside it", () => {
		const store = calendar();
		const week = store.weeks[0]!;
		expect(week.some((day) => day.outside)).toBe(true);
		expect(week.filter((day) => !day.outside).every((day) => day.iso.startsWith("2027-03"))).toBe(true);
	});

	test("today is whichever day the store was told, not whatever the clock says", () => {
		const today = calendar()
			.weeks.flat()
			.filter((day) => day.today);
		expect(today.map((day) => day.iso)).toEqual(["2027-03-12"]);
	});

	test("the title is the month and the year as the reader's language writes them", () => {
		expect(calendar({ locale: "en-GB" }).monthLabel).toBe("March 2027");
		// and never the year twice: `monthLabel` already carries it
		expect(calendar({ locale: "de-DE" }).monthLabel).toBe("März 2027");
	});

	test("stepping moves by months and by years, and the month on show is always its first", () => {
		// what is on show is a month, not a day: a page that hands it the 31st gets that month
		const store = calendar({ month: "2027-01-31" });
		expect(store.monthLabel).toBe("January 2027");
		store.stepMonth(1);
		expect(store.month).toBe("2027-02-01");
		store.stepYear(1);
		expect(store.month).toBe("2028-02-01");
		store.stepMonth(-1);
		expect(store.month).toBe("2028-01-01");
	});
});

describe("what a calendar will let you pick", () => {
	test("min and max shut off the days outside them, and the chevrons that lead there", () => {
		const store = calendar({ min: "2027-03-08", max: "2027-03-24" });
		expect(store.outOfBounds("2027-03-07")).toBe(true);
		expect(store.outOfBounds("2027-03-08")).toBe(false);
		expect(store.outOfBounds("2027-03-25")).toBe(true);
		expect(store.canGoBack).toBe(false);
		expect(store.canGoForward).toBe(false);
	});

	test("a day inside the bounds can still be shut off on its own", () => {
		const store = calendar({ disabledDays: ["2027-03-17"] });
		expect(store.outOfBounds("2027-03-17")).toBe(true);
		expect(store.outOfBounds("2027-03-18")).toBe(false);
		store.pick("2027-03-17");
		expect(store.value).toBe("");
	});

	test("picking a day that cannot be picked changes nothing at all", () => {
		const store = calendar({ min: "2027-03-08", value: "2027-03-10" });
		store.pick("2027-03-02");
		expect(store.value).toBe("2027-03-10");
	});
});

describe("the three kinds of selection", () => {
	test("one day replaces the last one", () => {
		const store = calendar();
		store.pick("2027-03-05");
		store.pick("2027-03-09");
		expect(store.picked).toEqual(["2027-03-09"]);
	});

	test("a range takes two presses, and the second can be the earlier day", () => {
		const store = calendar({ range: true });
		store.pick("2027-03-20");
		expect(store.picking).toBe("end");
		store.pick("2027-03-14");
		// pressing backwards gives the range you drew, not an empty one
		expect(store.value).toBe("2027-03-14");
		expect(store.end).toBe("2027-03-20");
		expect(store.picking).toBe("start");
		expect(store.inRangeInclusive("2027-03-17")).toBe(true);
		expect(store.inRangeInclusive("2027-03-21")).toBe(false);
	});

	test("a third press starts a new range rather than stretching the old one", () => {
		const store = calendar({ range: true, value: "2027-03-10", end: "2027-03-17" });
		store.pick("2027-03-22");
		expect(store.value).toBe("2027-03-22");
		expect(store.end).toBe("");
	});

	test("while a range waits for its far end, the day under the pointer previews it", () => {
		const store = calendar({ range: true });
		store.pick("2027-03-10");
		store.hover("2027-03-14");
		expect(store.shownRange).toEqual({ start: "2027-03-10", end: "2027-03-14" });
		// hovering back past the start previews the range the other way round
		store.hover("2027-03-06");
		expect(store.shownRange).toEqual({ start: "2027-03-06", end: "2027-03-10" });
		// and a day that cannot be picked previews nothing
		store.set("min", "2027-03-08");
		expect(store.shownRange).toBe(null);
	});

	test("the preview is only ever a preview: it is not something you can be left with", () => {
		const store = calendar({ range: true });
		store.hover("2027-03-14"); // nothing started yet
		expect(store.hovered).toBe("");
		store.pick("2027-03-10");
		store.hover("2027-03-14");
		store.pick("2027-03-14");
		expect(store.hovered).toBe("");
	});

	test("multiple days toggle, stay sorted, and keep `value` on the first of them", () => {
		const store = calendar({ multiple: true });
		store.pick("2027-03-09");
		store.pick("2027-03-05");
		expect(store.picked).toEqual(["2027-03-05", "2027-03-09"]);
		expect(store.value).toBe("2027-03-05");
		store.pick("2027-03-05");
		expect(store.picked).toEqual(["2027-03-09"]);
		expect(store.value).toBe("2027-03-09");
	});

	test("multiple wins over range, so a calendar is never half of each", () => {
		const store = calendar({ multiple: true, range: true });
		expect(store.mode).toBe("multiple");
		store.pick("2027-03-09");
		store.pick("2027-03-14");
		expect(store.picked).toEqual(["2027-03-09", "2027-03-14"]);
		expect(store.shownRange).toBe(null);
	});
});

describe("getting back to where something is", () => {
	test("going to the selection puts the month and the cursor back on it", () => {
		const store = calendar({ value: "2027-07-04" });
		store.setMonth("2027-11-01");
		store.goToSelection();
		expect(store.month).toBe("2027-07-01");
		expect(store.cursorDay).toBe("2027-07-04");
	});

	test("with nothing picked there is nowhere to go, and nothing moves", () => {
		const store = calendar();
		store.setMonth("2027-11-01");
		store.goToSelection();
		expect(store.month).toBe("2027-11-01");
		expect(store.hasSelection).toBe(false);
	});

	test("clearing takes the lot: the day, the range, the multiple and the cursor", () => {
		const store = calendar({ multiple: true });
		store.pick("2027-03-09");
		store.clear();
		expect(store.picked).toEqual([]);
		expect(store.value).toBe("");
		expect(store.cursor).toBe("");
	});

	test("the cursor follows the month when the keyboard walks off its edge", () => {
		const store = calendar();
		store.setCursor("2027-04-02");
		expect(store.month).toBe("2027-04-01");
		expect(store.cursorDay).toBe("2027-04-02");
	});
});
