import { describe, expect, test } from "bun:test";
import { angleFrom, clamp, fractionOf, toStep, valueAt } from "../src/lib/track";

describe("the arithmetic of a handle on a track", () => {
	test("clamp holds a number between its ends", () => {
		expect(clamp(5, 0, 1)).toBe(1);
		expect(clamp(-5, 0, 1)).toBe(0);
		expect(clamp(0.5, 0, 1)).toBe(0.5);
	});

	test("fractionOf: how far along, 0 to 1, and 0 on a track of no length", () => {
		expect(fractionOf(25, 0, 100)).toBe(0.25);
		expect(fractionOf(150, 0, 100)).toBe(1);
		expect(fractionOf(0, -50, 50)).toBe(0.5);
		expect(fractionOf(3, 3, 3)).toBe(0);
	});

	test("toStep: the nearest step from min, without float noise, between the ends", () => {
		expect(toStep(0.30000000000000004, 0, 1, 0.1)).toBe(0.3);
		expect(toStep(7, 0, 100, 5)).toBe(5);
		expect(toStep(8, 0, 100, 5)).toBe(10);
		expect(toStep(103, 0, 100, 5)).toBe(100);
		expect(toStep(7, 2, 100, 5)).toBe(7);
		// no step: only the ends hold
		expect(toStep(2.71, 0, 10, 0)).toBe(2.71);
		// ends given the wrong way round still hold
		expect(toStep(120, 100, 0, 10)).toBe(100);
	});

	test("valueAt: the value a fraction of the way along, on the steps", () => {
		expect(valueAt(0.5, 0, 200, 10)).toBe(100);
		expect(valueAt(0.33, 0, 1, 0.05)).toBe(0.35);
		expect(valueAt(2, 0, 10, 1)).toBe(10);
	});

	test("angleFrom: clockwise from three o'clock, 0 to 360", () => {
		expect(angleFrom(60, 50, 50, 50)).toBe(0);
		expect(angleFrom(50, 60, 50, 50)).toBe(90);
		expect(angleFrom(40, 50, 50, 50)).toBe(180);
		expect(angleFrom(50, 40, 50, 50)).toBe(270);
	});
});
