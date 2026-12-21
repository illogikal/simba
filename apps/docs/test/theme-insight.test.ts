import { describe, expect, test } from "bun:test";
import {
	classesFor,
	componentsAffected,
	contrastLevel,
	contrastRatio,
	dependentsIndex,
	usageIndex,
	withDependents,
} from "../src/docs/theme-insight";

const style = (decls: Record<string, string>) =>
	Object.assign([...Object.keys(decls)], { getPropertyValue: (n: string) => decls[n] ?? "" });

const sheets = [
	{
		cssRules: [
			{
				selectorText: ".spectrum:not(._0)",
				style: style({
					"--spectrum-accent-color-900": "#3b63fb",
					"--spectrum-accent-background-color-default": "var(--spectrum-accent-color-900)",
					"--spectrum-corner-radius-100": "4px",
				}),
			},
			{
				selectorText: ".spectrum-Button--accent",
				style: style({ "background-color": "var(--spectrum-accent-background-color-default)" }),
			},
			{ selectorText: ".spectrum-Button-host", style: style({ "border-radius": "var(--spectrum-corner-radius-100)" }) },
			{
				// nested in a media query, and touching two components at once
				cssRules: [
					{
						selectorText: ".spectrum-ProgressCircle, .spectrum-Icon",
						style: style({ color: "var(--spectrum-accent-color-900, red)" }),
					},
				],
			},
		],
	},
];

const raw = new Map([
	["--spectrum-accent-color-900", "#3b63fb"],
	["--spectrum-accent-background-color-default", "var(--spectrum-accent-color-900)"],
	["--spectrum-button-bg", "var(--spectrum-accent-background-color-default)"],
	["--loop-a", "var(--loop-b)"],
	["--loop-b", "var(--loop-a)"],
]);

describe("what an override reaches", () => {
	test("a component id becomes the classes its rules use", () => {
		expect(classesFor("button")).toEqual([".spectrum-Button", ".spectrum-Button-host", ".isn-Button"]);
		expect(classesFor("progress-circle")).toEqual([
			".spectrum-ProgressCircle",
			".spectrum-ProgressCircle-host",
			".isn-ProgressCircle",
		]);
	});

	test("variables that resolve through a variable, however many steps away", () => {
		const dependents = dependentsIndex(raw);
		expect(withDependents("--spectrum-accent-color-900", dependents).sort()).toEqual([
			"--spectrum-accent-background-color-default",
			"--spectrum-accent-color-900",
			"--spectrum-button-bg",
		]);
		// a cycle between two variables must not hang
		expect(withDependents("--loop-a", dependents).sort()).toEqual(["--loop-a", "--loop-b"]);
	});

	test("components are found through the chain, not only where the variable is named", () => {
		const usage = usageIndex(sheets, ["button", "icon", "progress-circle"]);
		const dependents = dependentsIndex(raw);
		// no rule mentions --spectrum-accent-color-900 on the button; it arrives via the alias
		expect(componentsAffected("--spectrum-accent-color-900", usage, dependents)).toEqual([
			"button",
			"icon",
			"progress-circle",
		]);
		expect(componentsAffected("--spectrum-corner-radius-100", usage, dependents)).toEqual(["button"]);
		expect(componentsAffected("--spectrum-nothing-uses-this", usage, dependents)).toEqual([]);
	});
});

describe("contrast", () => {
	test("the WCAG ratio, and what it passes", () => {
		expect(contrastRatio("rgb(0, 0, 0)", "rgb(255, 255, 255)")).toBeCloseTo(21, 5);
		expect(contrastRatio("rgb(255, 255, 255)", "rgb(255, 255, 255)")).toBeCloseTo(1, 5);
		expect(contrastRatio("not a colour", "rgb(0, 0, 0)")).toBeNull();

		expect(contrastLevel(21)).toBe("AAA");
		expect(contrastLevel(4.5)).toBe("AA");
		expect(contrastLevel(3.2)).toBe("AA-large");
		expect(contrastLevel(2.9)).toBe("fail");
	});
});
