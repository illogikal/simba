/**
 * A component's documentation is one plain object (a "doc spec"). The docs page,
 * the options form, the code generator, the code parser and the playground store
 * are all driven by it, so adding a component means writing its spec — no page code.
 */

export type PropType = "boolean" | "enum" | "string" | "number" | "icon";
export type PropValue = boolean | string | number;

export interface EnumOption {
	value: string;
	label: string;
}

export interface PropSpec {
	type: PropType;
	description: string;
	/** Value used when the attribute is left out. Attributes equal to it are omitted from generated code. */
	default: PropValue;
	/** enum only */
	options?: EnumOption[];
	/** Rendered as the tag's text content (`<Button> "Save"`) instead of an attribute. */
	content?: boolean;
	/** Form group heading in the Options tab. */
	group?: string;
	/** Hidden from the options form (still documented and parsed). */
	hidden?: boolean;
	placeholder?: string;
}

export interface SlotSpec {
	name: string;
	description: string;
}

export interface EventSpec {
	name: string;
	description: string;
}

export interface Preset {
	name: string;
	values: Record<string, PropValue>;
}

export interface DocSpec {
	/** URL id: /components/<id> */
	id: string;
	name: string;
	/** Imba tag name, e.g. "Button" */
	tag: string;
	/** Module the tag is imported from in generated code */
	importFrom: string;
	description: string;
	props: Record<string, PropSpec>;
	slots?: SlotSpec[];
	events?: EventSpec[];
	presets?: Preset[];
	/** `--mod-*` custom properties the Spectrum CSS of this component reads */
	mods?: string[];
	spectrum?: { package: string; docs: string };
	/** Background for the preview, from the current values (static white buttons need a dark stage). */
	stage?: (values: Record<string, PropValue>) => "default" | "dark" | "light";
}

export function defaults(spec: DocSpec): Record<string, PropValue> {
	const out: Record<string, PropValue> = {};
	for (const [key, prop] of Object.entries(spec.props)) out[key] = prop.default;
	return out;
}

export function contentProp(spec: DocSpec): string | null {
	return Object.keys(spec.props).find((key) => spec.props[key]!.content) ?? null;
}

export function enumValues(prop: PropSpec): string[] {
	return (prop.options ?? []).map((o) => o.value);
}

export function typeLabel(prop: PropSpec): string {
	if (prop.type === "enum")
		return enumValues(prop)
			.map((v) => `'${v}'`)
			.join(" | ");
	if (prop.type === "icon") return "string (workflow icon name)";
	return prop.type;
}

/**
 * Converts a raw value (from a form control, a URL query or parsed code) to the
 * prop's type. Returns `{ ok: false }` when it can't be used.
 */
export function coerce(prop: PropSpec, raw: unknown): { ok: true; value: PropValue } | { ok: false; reason: string } {
	switch (prop.type) {
		case "boolean": {
			if (typeof raw === "boolean") return { ok: true, value: raw };
			if (raw === "yes" || raw === "true" || raw === "on" || raw === "1") return { ok: true, value: true };
			if (raw === "no" || raw === "false" || raw === "off" || raw === "0") return { ok: true, value: false };
			return { ok: false, reason: "expected yes or no" };
		}
		case "number": {
			const n = typeof raw === "number" ? raw : Number(raw);
			return Number.isFinite(n) ? { ok: true, value: n } : { ok: false, reason: "expected a number" };
		}
		case "enum": {
			const value = String(raw);
			const values = enumValues(prop);
			return values.includes(value)
				? { ok: true, value }
				: { ok: false, reason: `expected one of ${values.map((v) => `'${v}'`).join(", ")}` };
		}
		default:
			return typeof raw === "string" || typeof raw === "number"
				? { ok: true, value: String(raw) }
				: { ok: false, reason: "expected text" };
	}
}
