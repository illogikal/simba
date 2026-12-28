import { describe, expect, test } from "bun:test";
import { createSkeletonStore } from "../src/components/skeleton/skeleton.imba";
import { setStrings, strings } from "../src/lib/strings";

describe("Skeleton", () => {
	test("defaults: three lines of text, pulsing, read out as loading", () => {
		const store = createSkeletonStore();
		expect(store.variant).toBe("text");
		expect(store.shownCount).toBe(3);
		expect(store.animated).toBe(true);
		expect(store.label).toBe(strings.loading);
	});

	test("the count is a whole number from 1 to 50, however it comes", () => {
		expect(createSkeletonStore({ count: 0 }).shownCount).toBe(1);
		expect(createSkeletonStore({ count: 2.6 }).shownCount).toBe(3);
		expect(createSkeletonStore({ count: 500 }).shownCount).toBe(50);
		expect(createSkeletonStore({ count: 4 }).indexes).toEqual([0, 1, 2, 3]);
	});

	test("an unknown variant is dropped; the lines keep the same lengths on every draw", () => {
		const store = createSkeletonStore({ variant: "circles" });
		expect(store.variant).toBe("text");
		const widthOf = store.widthOf as (at: number) => string;
		expect(widthOf(0)).toBe(widthOf(6));
		expect(store.variantClass).toBe("spectrum-Skeleton--text");
	});

	test("the label follows the app's words when none is given", () => {
		const was = strings.loading;
		setStrings({ loading: "Wird geladen …" });
		expect(createSkeletonStore().label).toBe("Wird geladen …");
		setStrings({ loading: was });
	});
});
