/**
 * Generates the Imba snippet shown in the Code tab from a spec and the current values. The
 * component's data goes into its store, as the library intends, and the tag gets the store:
 *
 *   import { Button, createButtonStore } from 'imba-spectrum-next/button'
 *
 *   const button = createButtonStore({ variant: 'negative', size: 'L', label: 'Delete' })
 *
 *   <Button store=button [--mod-button-border-radius:4px]>
 *
 * Values equal to their default are left out. More than three are written one per line.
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
	return quote(value);
}

/** `key: value` for every value that differs from its default (content props included). */
export function storeEntries(spec: DocSpec, values: Record<string, PropValue>): string[] {
	const out: string[] = [];
	for (const [key, prop] of Object.entries(spec.props)) {
		const value = values[key] ?? prop.default;
		// an empty string that differs from a non-empty default is written too (`name: ''`),
		// or reading the code back would bring the default back
		if (value === prop.default) continue;
		out.push(`${key}: ${formatValue(value)}`);
	}
	return out;
}

/** The variable that holds the component's store: Button → button, ProgressCircle → progressCircle. */
export function storeVariable(spec: DocSpec): string {
	return spec.tag[0]!.toLowerCase() + spec.tag.slice(1);
}

export function styleBlock(mods: Record<string, string>): string | null {
	const entries = Object.entries(mods).filter(([, v]) => v.trim() !== "");
	if (!entries.length) return null;
	return `[${entries.map(([k, v]) => `${k}:${v.trim()}`).join(" ")}]`;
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
	const tag = `<${spec.tag} store=${variable}${style ? ` ${style}` : ""}>`;
	return `import { ${spec.tag}, ${factory} } from '${spec.importFrom}'\n\nconst ${variable} = ${create}\n\n${tag}\n`;
}
