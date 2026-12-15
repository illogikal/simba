/**
 * Each docs spec (`<name>.docs.ts`) describes the same fields as its component's store
 * (`<name>.store.imba` in the library): every documented prop is a store field and the other
 * way round, with the same kind of value, the same enum options and the same default.
 * Every default must match, text and null included: generated code leaves defaults out, so
 * a docs default that isn't the store's would make the sample code wrong. The playground's
 * starting sample (`"Button"`, a value of 60) goes in the prop's `example` instead.
 */
import { describe, expect, test } from "bun:test";
import { loadAllDocs } from "../src/docs/registry";

const docs = await loadAllDocs();

/** `("accent" | "primary")?` → { kind: "enum", values: ["accent", "primary"] }; `(number | null?)` → number */
function fieldKind(type: { describe(): string }): { kind: string; values?: string[] } {
	let text = type.describe();
	// drop the optional mark, the wrapping parentheses and a maybeNull's `| null`, in any order
	for (let prev = ""; prev !== text; ) {
		prev = text;
		text = text
			.replace(/\?$/, "")
			.replace(/^\((.*)\)$/, "$1")
			.replace(/ \| null\??$/, "");
	}
	if (["string", "number", "boolean"].includes(text)) return { kind: text };
	const values = text.split(" | ");
	if (values.every((v) => /^".*"$/.test(v))) return { kind: "enum", values: values.map((v) => JSON.parse(v)) };
	return { kind: text };
}

const SPEC_KIND: Record<string, string> = {
	boolean: "boolean",
	number: "number",
	string: "string",
	icon: "string",
	enum: "enum",
};

describe("docs specs match the stores", () => {
	for (const spec of docs) {
		test(spec.id, async () => {
			const mod = await import(`simba/${spec.id}`);
			const Model = mod[`${spec.tag}Store`];
			expect(Model, `${spec.tag}Store exported by simba/${spec.id}`).toBeDefined();
			const fields = Model.properties as Record<string, { describe(): string }>;
			const initial = Model.create();

			// a prop marked `preview` is a control for the demo, not for the component, so the
			// store has no field behind it
			const own = Object.entries(spec.props).filter(([, prop]) => !prop.preview);
			expect(own.map(([key]) => key).sort(), "documented props = store fields").toEqual(Object.keys(fields).sort());
			for (const [key, prop] of own) {
				const field = fieldKind(fields[key]!);
				const where = `${spec.id}.${key}`;
				expect(field.kind, `${where}: kind`).toBe(SPEC_KIND[prop.type]!);
				if (prop.type === "enum") {
					expect((prop.options ?? []).map((o) => String(o.value)).sort(), `${where}: options`).toEqual(
						[...field.values!].sort(),
					);
				}
				expect(prop.default, `${where}: default`).toBe(initial[key]);
			}
		});
	}
});
