/**
 * Generates the Imba snippet shown in the Code tab from a spec and the current values. The
 * component's data goes into its store, as the library intends, and the tag gets the store:
 *
 *   import { Button, createButtonStore } from 'simba/button'
 *
 *   const button = createButtonStore({ variant: 'danger', size: 'L', label: 'Delete' })
 *
 *   <Button store=button [--mod-button-border-radius:4px]>
 *
 * Values equal to their default are left out. More than three are written one per line. A
 * component that holds other components gets them from `spec.sample` (see spec.ts), so the
 * sample shows the shape an app would write rather than an empty tag.
 */
import type { DocSpec, PropValue } from "./spec";

const MAX_INLINE_ENTRIES = 3;

export function quote(text: string): string {
	return `'${text.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}

export function formatValue(value: PropValue): string {
	if (value === null) return "null";
	if (typeof value === "boolean") return value ? "yes" : "no";
	if (typeof value === "number") return String(value);
	// a `list` prop (the calendar's `values`, `disabledDays`) is written as an Imba array.
	// `Array.isArray` does not narrow a `readonly string[]` out of the union, so the check is
	// on the type instead.
	if (typeof value !== "string") return `[${value.map(quote).join(", ")}]`;
	return quote(value);
}

/** `key: value` for every value that differs from its default (content props included). */
export function storeEntries(spec: DocSpec, values: Record<string, PropValue>): string[] {
	const out: string[] = [];
	for (const [key, prop] of Object.entries(spec.props)) {
		// a control for the demo is not a store field, so it never belongs in the sample
		if (prop.preview) continue;
		const value = values[key] ?? prop.default;
		// A `list` prop (the calendar's `values`, the tour's `steps`) holds more than one of
		// something, which the playground cannot edit: it carries an empty string where the
		// store has an empty array, and `[] !== []` anyway. Either way, nothing to write.
		if (prop.type === "list" && (!value || (Array.isArray(value) && value.length === 0))) continue;
		// an empty string that differs from a non-empty default is written too (`name: ''`),
		// or reading the code back would bring the default back
		if (value === prop.default) continue;
		out.push(`${key}: ${formatValue(value)}`);
	}
	return out;
}

/**
 * A word Imba keeps for itself, which cannot name a variable. Lower-casing a tag name usually
 * gives a fine variable — Button → button — but a few land on a keyword, and `const switch =`
 * does not compile.
 */
const RESERVED = new Set([
	"await",
	"break",
	"case",
	"catch",
	"class",
	"const",
	"continue",
	"debugger",
	"def",
	"default",
	"delete",
	"do",
	"elif",
	"else",
	"export",
	"extend",
	"extends",
	"finally",
	"for",
	"function",
	"if",
	"import",
	"in",
	"instanceof",
	"let",
	"new",
	"return",
	"self",
	"super",
	"switch",
	"tag",
	"then",
	"this",
	"throw",
	"try",
	"typeof",
	"unless",
	"until",
	"var",
	"void",
	"when",
	"while",
	"with",
	"yield",
]);

/**
 * The variable that holds the component's store: Button → button, ProgressCircle →
 * progressCircle, Switch → switchStore (since `switch` is Imba's).
 */
export function storeVariable(spec: DocSpec): string {
	const name = spec.tag[0]!.toLowerCase() + spec.tag.slice(1);
	return RESERVED.has(name) ? `${name}Store` : name;
}

export function styleBlock(mods: Record<string, string>): string | null {
	const entries = Object.entries(mods).filter(([, v]) => v.trim() !== "");
	if (!entries.length) return null;
	return `[${entries.map(([k, v]) => `${k}:${v.trim()}`).join(" ")}]`;
}

/** The sample's children for these values, whether the spec lists them or works them out. */
export function sampleChildren(spec: DocSpec, values: Record<string, PropValue>): string[] {
	const children = spec.sample?.children;
	return (typeof children === "function" ? children(values) : children) ?? [];
}

/**
 * The sample's import lines: the tag and its factory first, then whatever the children need.
 * An extra import from the component's own module is merged into the first line rather than
 * repeated — `<BreadcrumbItem>` comes from the same module as `<Breadcrumbs>`.
 */
export function sampleImports(spec: DocSpec, names: string[]): string[] {
	const own = [...names];
	const extra: string[] = [];
	for (const line of spec.sample?.imports ?? []) {
		const match = /^import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]\s*$/.exec(line.trim());
		if (match && match[2] === spec.importFrom) {
			for (const name of match[1]!
				.split(",")
				.map((n) => n.trim())
				.filter(Boolean)) {
				if (!own.includes(name)) own.push(name);
			}
		} else extra.push(line);
	}
	return [`import { ${own.join(", ")} } from '${spec.importFrom}'`, ...extra];
}

export function generateCode(
	spec: DocSpec,
	values: Record<string, PropValue>,
	mods: Record<string, string> = {},
): string {
	const factory = `create${spec.tag}Store`;
	const variable = storeVariable(spec);
	const entries = storeEntries(spec, values);
	const create = !entries.length
		? `${factory}!`
		: entries.length > MAX_INLINE_ENTRIES
			? `${factory}({\n${entries.map((e) => `\t${e}`).join("\n")}\n})`
			: `${factory}({ ${entries.join(", ")} })`;
	const style = styleBlock(mods);
	// what the page does with the value, for a component that hands one back
	const binding = spec.binding;
	const tag = `<${spec.tag} store=${variable}${binding ? ` ${binding.attribute}` : ""}${style ? ` ${style}` : ""}>`;
	const children = sampleChildren(spec, values)
		.map((line) => `\t${line}`)
		.join("\n");
	const imports = sampleImports(spec, [spec.tag, factory]);
	const handler = binding ? `${binding.code.join("\n")}\n\n` : "";
	return `${imports.join("\n")}\n\nconst ${variable} = ${create}\n\n${handler}${tag}\n${children ? `${children}\n` : ""}`;
}
