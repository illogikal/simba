import { describe, expect, test } from "bun:test";
import { buttonDocs } from "../src/components/button/button.docs";
import { generateCode } from "../src/docs/codegen";
import { parseCode, parseStyle } from "../src/docs/parse";
import { createPlayground } from "../src/docs/playground";
import { docForPath } from "../src/docs/registry";
import { coerce, defaults } from "../src/docs/spec";

const spec = buttonDocs;

describe("coerce", () => {
	test("booleans accept yes/no, true/false, on/off", () => {
		const prop = spec.props.disabled!;
		expect(coerce(prop, "yes")).toEqual({ ok: true, value: true });
		expect(coerce(prop, "off")).toEqual({ ok: true, value: false });
		expect(coerce(prop, "maybe").ok).toBe(false);
	});

	test("enums only accept their options", () => {
		expect(coerce(spec.props.size!, "XL")).toEqual({ ok: true, value: "XL" });
		const bad = coerce(spec.props.size!, "XXL");
		expect(bad.ok).toBe(false);
		if (!bad.ok) expect(bad.reason).toContain("'XL'");
	});
});

describe("generateCode", () => {
	test("defaults give a bare tag with the label as content", () => {
		expect(generateCode(spec, defaults(spec))).toBe(
			"import { Button } from 'imba-spectrum-next/button'\n\n<Button> \"Button\"\n",
		);
	});

	test("only changed attributes are written; true booleans as flags", () => {
		const code = generateCode(spec, { ...defaults(spec), variant: "negative", pending: true, label: "Delete" });
		expect(code).toContain("<Button variant='negative' pending> \"Delete\"");
	});

	test("more than three attributes go one per line, mods as a style block", () => {
		const code = generateCode(
			spec,
			{ ...defaults(spec), variant: "primary", treatment: "outline", size: "L", icon: "Edit" },
			{ "--mod-button-border-radius": "4px" },
		);
		expect(code).toContain("<Button\n\ticon='Edit'\n\tvariant='primary'");
		expect(code).toContain('\t[--mod-button-border-radius:4px]\n> "Button"');
	});

	test("quotes in values are escaped", () => {
		const code = generateCode(spec, { ...defaults(spec), href: "it's", label: 'say "hi"' });
		expect(code).toContain("href='it\\'s'");
		expect(code).toContain('"say \\"hi\\""');
	});
});

describe("parseCode", () => {
	test("round-trips generated code", () => {
		const values = {
			...defaults(spec),
			variant: "secondary",
			treatment: "outline",
			size: "XL",
			icon: "Add",
			hide_label: true,
			label: 'It\'s "new"',
		};
		const mods = { "--mod-button-height": "48px", "--mod-button-font-family": "Georgia, serif" };
		const result = parseCode(spec, generateCode(spec, values, mods));
		expect(result.errors).toEqual([]);
		expect(result.values).toEqual(values);
		expect(result.mods).toEqual(mods);
	});

	test("left-out attributes fall back to their defaults", () => {
		const result = parseCode(spec, `<Button size='L'> "Go"`);
		expect(result.values.variant).toBe("accent");
		expect(result.values.size).toBe("L");
		expect(result.values.label).toBe("Go");
	});

	test("accepts double quotes, yes/no, true/false", () => {
		const result = parseCode(spec, `<Button variant="negative" disabled=true pending=no> 'x'`);
		expect(result.ok).toBe(true);
		expect(result.values).toMatchObject({ variant: "negative", disabled: true, pending: false, label: "x" });
	});

	test("reports invalid values with their line, and unknown attributes as warnings", () => {
		const result = parseCode(spec, `import x\n\n<Button\n\tsize='XXL'\n\tcolour='red'\n> "x"`);
		expect(result.ok).toBe(false);
		expect(result.errors).toEqual([{ line: 4, message: "size: expected one of 'S', 'M', 'L', 'XL'" }]);
		expect(result.warnings[0]).toEqual({ line: 5, message: 'Unknown attribute "colour" is ignored' });
	});

	test("expressions are refused, not evaluated", () => {
		const result = parseCode(spec, `<Button disabled=isBusy label={x}>`);
		expect(result.errors.map((e) => e.message)).toEqual([
			"disabled: only literal values can be edited here",
			"label: only literal values can be edited here",
		]);
	});

	test("missing tag or closing > is an error", () => {
		expect(parseCode(spec, "<Link>").errors[0]!.message).toBe("No <Button> tag found");
		expect(parseCode(spec, "<Button size='L'").errors[0]!.message).toContain("missing its closing >");
	});

	test("style blocks keep values with spaces", () => {
		expect(parseStyle("--a:1px solid red --b: 2px")).toEqual({ "--a": "1px solid red", "--b": "2px" });
	});
});

describe("playground store", () => {
	test("set validates and clears the preset", () => {
		const pg = createPlayground(spec);
		expect(pg.applyPreset("Delete")).toBe(true);
		expect(pg.preset).toBe("Delete");
		expect(pg.set("size", "XXL")).toBe(false);
		expect(pg.value("size")).toBe("M");
		expect(pg.set("size", "L")).toBe(true);
		expect(pg.preset).toBeNull();
	});

	test("applyCode updates values and mods; invalid code changes nothing", () => {
		const pg = createPlayground(spec);
		pg.applyCode(`<Button variant='primary' [--mod-button-border-radius:2px]> "A"`);
		expect(pg.value("variant")).toBe("primary");
		expect(pg.modMap).toEqual({ "--mod-button-border-radius": "2px" });

		pg.applyCode(`<Button variant='purple'> "B"`);
		expect(pg.errors).toHaveLength(1);
		expect(pg.value("variant")).toBe("primary");
		expect(pg.value("label")).toBe("A");
	});

	test("query round-trips through loadQuery", () => {
		const pg = createPlayground(spec);
		pg.set("variant", "negative");
		pg.set("pending", true);
		pg.setMod("--mod-button-height", "40px");
		expect(pg.query).toBe("variant=negative&pending=true&--mod-button-height=40px");

		const copy = createPlayground(spec, `?${pg.query}&size=bogus&nope=1`);
		expect(copy.valueMap).toEqual(pg.valueMap);
		expect(copy.modMap).toEqual(pg.modMap);
	});

	test("code follows the values", () => {
		const pg = createPlayground(spec);
		pg.set("label", "Save");
		expect(pg.code).toContain('<Button> "Save"');
		pg.reset();
		expect(pg.code).toContain('<Button> "Button"');
	});

	test("stage turns dark for static white", () => {
		const pg = createPlayground(spec);
		expect(pg.stage).toBe("default");
		pg.set("static_color", "white");
		expect(pg.stage).toBe("dark");
	});
});

describe("registry", () => {
	test("finds docs by path", () => {
		expect(docForPath("/components/button")?.tag).toBe("Button");
		expect(docForPath("/components/nope")).toBeUndefined();
		expect(docForPath("/")).toBeUndefined();
	});

	test("button mods come from @spectrum-css/button metadata", () => {
		expect(spec.mods).toContain("--mod-button-border-radius");
		expect(spec.mods!.every((m) => m.startsWith("--mod-button-"))).toBe(true);
	});
});

describe("code generation edge cases", () => {
	test("text with braces stays text (Imba interpolates {…} in double quotes)", () => {
		const label = 'it\'s {x} \\ "q"';
		const code = generateCode(buttonDocs, { ...defaults(buttonDocs), label });
		expect(code).toContain("\\{x\\}");
		expect(parseCode(buttonDocs, code).values.label).toBe(label);
	});
});
