/**
 * Generates the Imba snippet shown in the Code tab from a spec and the current values.
 *
 *   import { Button } from 'imba-spectrum-next/button'
 *
 *   <Button variant='negative' size='L' [--mod-button-border-radius:4px]> "Delete"
 *
 * Attributes equal to their default are left out. More than three attributes
 * are written one per line.
 */
import { contentProp, type DocSpec, type PropValue } from "./spec";

const MAX_INLINE_ATTRIBUTES = 3;

export function quote(text: string): string {
	return `'${text.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}

export function formatValue(value: PropValue): string {
	if (typeof value === "boolean") return value ? "yes" : "no";
	if (typeof value === "number") return String(value);
	return quote(value);
}

export function attributes(spec: DocSpec, values: Record<string, PropValue>): string[] {
	const out: string[] = [];
	for (const [key, prop] of Object.entries(spec.props)) {
		if (prop.content) continue;
		const value = values[key] ?? prop.default;
		if (value === prop.default) continue;
		if (typeof value === "string" && value === "" && prop.type !== "enum") continue;
		out.push(prop.type === "boolean" && value === true ? key : `${key}=${formatValue(value)}`);
	}
	return out;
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
	const attrs = attributes(spec, values);
	const style = styleBlock(mods);
	if (style) attrs.push(style);

	const content = contentProp(spec);
	const text = content ? String(values[content] ?? spec.props[content]!.default ?? "") : "";
	// a double-quoted Imba string interpolates {…}: escape the braces
	const body = text ? ` ${JSON.stringify(text).replace(/[{}]/g, "\\$&")}` : "";

	const open =
		attrs.length > MAX_INLINE_ATTRIBUTES
			? `<${spec.tag}\n${attrs.map((a) => `\t${a}`).join("\n")}\n>`
			: `<${[spec.tag, ...attrs].join(" ")}>`;

	return `import { ${spec.tag} } from '${spec.importFrom}'\n\n${open}${body}\n`;
}
