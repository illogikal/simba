/**
 * simba's own words in the page's language, in the playground.
 *
 * A component's built-in words ("Previous", "Close", "Loading…") come from simba's shared word
 * list, which the docs switch with the site's language (`setStrings(stringsIn(locale))` in
 * i18n/index.ts). The playground, though, hands the preview every prop, its default included,
 * and a doc's defaults are written in English: so a German page drew Pagination with
 * "Previous" and "Next", which no German app using the component would see.
 *
 * Here a string prop still at its English default, when that default is one of simba's words,
 * goes to the preview in the page's language instead, the way the component draws it when the
 * prop is left out. The code shown is unchanged: the value is still the default, so it is not
 * written out.
 */
import { englishStrings, strings } from "simba";
import type { DocSpec, PropValue } from "./spec";

const wordFor = new Map<string, keyof typeof englishStrings>(
	(Object.keys(englishStrings) as Array<keyof typeof englishStrings>).map((key) => [englishStrings[key], key]),
);

export function inPageLanguage(spec: DocSpec, values: Record<string, PropValue>): Record<string, PropValue> {
	let out: Record<string, PropValue> | null = null;
	for (const [key, prop] of Object.entries(spec.props)) {
		if (prop.type !== "string" || typeof prop.default !== "string") continue;
		if (values[key] !== prop.default) continue;
		const word = wordFor.get(prop.default);
		if (!word || strings[word] === prop.default) continue;
		out ??= { ...values };
		out[key] = strings[word];
	}
	return out ?? values;
}
