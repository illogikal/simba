import { beforeEach, describe, expect, test } from "bun:test";
import { componentsUsing, forgetComponentUsage } from "../src/docs/component-usage";

const style = (decls: Record<string, string>) =>
	Object.assign([...Object.keys(decls)], { getPropertyValue: (n: string) => decls[n] ?? "" });

/** The shape the real page has: general tokens, aliases, and a component claiming one. */
const sheets = [
	{
		cssRules: [
			{
				selectorText: ".spectrum:not(._0)",
				style: style({
					"--spectrum-accent-color-900": "#3b63fb",
					"--spectrum-accent-background-color-default": "var(--spectrum-accent-color-900)",
					"--spectrum-unused-token": "4px",
				}),
			},
			{
				// exactly how button.styles.imba claims the accent colour
				selectorText: ".spectrum-Button.spectrum-Button--accent",
				style: style({
					"--spectrum-button-background-color-default": "var(--spectrum-accent-background-color-default)",
				}),
			},
			{
				// read only as the fallback behind a --mod-*: still what the component uses
				selectorText: ".spectrum-ProgressCircle",
				style: style({ "border-width": "var(--mod-progress-circle-width, var(--spectrum-unused-token))" }),
			},
		],
	},
];

describe("which components a variable reaches", () => {
	beforeEach(forgetComponentUsage);

	test("through the alias chain, not only where the variable is named", () => {
		// no button rule mentions the accent colour; it arrives through the alias
		expect(componentsUsing("--spectrum-accent-color-900", sheets, ["button", "progress-circle"])).toEqual(["button"]);
		expect(componentsUsing("--spectrum-accent-background-color-default", sheets, ["button"])).toEqual(["button"]);
	});

	test("a variable used as the fallback behind a more specific one still counts", () => {
		expect(componentsUsing("--spectrum-unused-token", sheets, ["button", "progress-circle"])).toEqual([
			"progress-circle",
		]);
	});

	test("nothing is claimed for a variable no component reads", () => {
		expect(componentsUsing("--spectrum-nobody-reads-this", sheets, ["button"])).toEqual([]);
	});

	test("the scan happens once; forgetting it lets a new set of sheets be read", () => {
		expect(componentsUsing("--spectrum-accent-color-900", sheets, ["button"])).toEqual(["button"]);
		// the cached index answers, so these other sheets are not looked at
		expect(componentsUsing("--spectrum-accent-color-900", [], ["button"])).toEqual(["button"]);
		forgetComponentUsage();
		expect(componentsUsing("--spectrum-accent-color-900", [], ["button"])).toEqual([]);
	});
});
