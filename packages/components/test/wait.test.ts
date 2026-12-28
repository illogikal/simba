import { describe, expect, test } from "bun:test";
import { waitForCondition, waitForStable } from "../src/lib/wait";

describe("waiting for something to become true", () => {
	test("true straight away does not wait", async () => {
		const began = Date.now();
		expect(await waitForCondition(() => true)).toBe(true);
		expect(Date.now() - began).toBeLessThan(25);
	});

	test("true after a few polls", async () => {
		let polls = 0;
		expect(await waitForCondition(() => ++polls >= 3, { every: 5 })).toBe(true);
		expect(polls).toBe(3);
	});

	test("an async condition, which is the point of it", async () => {
		let polls = 0;
		const asked = async () => {
			await Bun.sleep(1);
			return ++polls >= 2;
		};
		expect(await waitForCondition(asked, { every: 5 })).toBe(true);
	});

	// It answers rather than throwing: a caller watching something that may simply never happen —
	// a frame that has stopped replying — wants to carry on either way.
	test("a timeout answers false instead of throwing", async () => {
		expect(await waitForCondition(() => false, { timeout: 40, every: 10 })).toBe(false);
	});

	test("the condition is asked once more before giving up", async () => {
		let polls = 0;
		await waitForCondition(
			() => {
				polls++;
				return false;
			},
			{ timeout: 0, every: 10 },
		);
		expect(polls).toBe(1);
	});
});

describe("waiting for something to stop changing", () => {
	test("a value that settles", async () => {
		const readings = [1, 2, 3, 3, 3, 3];
		let at = 0;
		expect(await waitForStable(() => readings[Math.min(at++, readings.length - 1)], { every: 1 })).toBe(3);
	});

	// A page that draws in waves answers one way, then another, then settles. A single reading is
	// a race; the same reading three polls running is an answer.
	test("a value that keeps moving times out", async () => {
		let n = 0;
		expect(await waitForStable(() => n++, { timeout: 40, every: 5 })).toBeUndefined();
	});

	test("a value stable from the first reading still needs the polls to agree", async () => {
		let polls = 0;
		const value = await waitForStable(
			() => {
				polls++;
				return "same";
			},
			{ times: 3, every: 1 },
		);
		expect(value).toBe("same");
		expect(polls).toBe(3);
	});
});
