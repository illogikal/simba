/**
 * One-off: adds the enum labels of batch 7 (`docs.values.<value>`) to all five locale files.
 * Run with `bun run tools/batch7-values.ts`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const localeDir = join(resolve(import.meta.dir, ".."), "apps/docs/src/i18n/locales");

const VALUES: Record<string, Record<string, string>> = {
	en: {
		contains: "Anywhere in the row",
		starts: "At the start of the row",
		none: "No filtering",
		decimal: "Plain number",
		currency: "Money",
		percent: "Percentage",
		compact: "Shortened",
		browser: "Browser window",
		phone: "Phone",
		both: "Both",
	},
	de: {
		contains: "Irgendwo in der Zeile",
		starts: "Am Anfang der Zeile",
		none: "Ohne Filtern",
		decimal: "Schlichte Zahl",
		currency: "Geld",
		percent: "Prozent",
		compact: "Gekürzt",
		browser: "Browserfenster",
		phone: "Telefon",
		both: "Beides",
	},
	es: {
		contains: "En cualquier parte de la fila",
		starts: "Al principio de la fila",
		none: "Sin filtrar",
		decimal: "Número llano",
		currency: "Dinero",
		percent: "Porcentaje",
		compact: "Abreviado",
		browser: "Ventana de navegador",
		phone: "Teléfono",
		both: "Los dos",
	},
	ja: {
		contains: "行のどこかに一致",
		starts: "行の先頭に一致",
		none: "絞り込まない",
		decimal: "そのままの数",
		currency: "金額",
		percent: "パーセント",
		compact: "短縮形",
		browser: "ブラウザーの窓",
		phone: "スマートフォン",
		both: "両方",
	},
	zh: {
		contains: "行内任意位置",
		starts: "行的开头",
		none: "不过滤",
		decimal: "普通数字",
		currency: "金额",
		percent: "百分比",
		compact: "缩写",
		browser: "浏览器窗口",
		phone: "手机",
		both: "两者",
	},
};

if (import.meta.main) {
	for (const [language, values] of Object.entries(VALUES)) {
		const path = join(localeDir, `${language}.ts`);
		const text = readFileSync(path, "utf8");
		const at = text.indexOf("\t\tvalues: {\n");
		if (at < 0) throw new Error(`${language}: no docs.values block`);
		const start = at + "\t\tvalues: {\n".length;
		const added = Object.entries(values)
			.filter(([value]) => !new RegExp(`\n\t\t\t"?${value}"?:`).test(text.slice(at, text.indexOf("\n\t\t},", at))))
			.map(
				([value, label]) =>
					`\t\t\t${/^[a-z][a-zA-Z0-9]*$/.test(value) ? value : `"${value}"`}: ${JSON.stringify(label)},\n`,
			)
			.join("");
		writeFileSync(path, text.slice(0, start) + added + text.slice(start));
		console.log(`${language}: ${added.split("\n").length - 1} labels`);
	}
}
