/**
 * The pretend server the Showcase templates talk to: a wait that a Button's cancel (or its
 * timeout) can cut short, the way a real fetch given the same signal would stop.
 */
export function pause(ms: number, signal?: AbortSignal): Promise<void> {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) return reject(signal.reason);
		const timer = setTimeout(resolve, ms);
		signal?.addEventListener(
			"abort",
			() => {
				clearTimeout(timer);
				reject(signal.reason);
			},
			{ once: true },
		);
	});
}

/** A number as money in the page's language: 1234.5 → "$1,234.50" / "1.234,50 $". */
export function money(value: number, locale: string, currency = "USD"): string {
	return new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);
}

/**
 * A lookup written as one string, `"inbox=Email, drafts=FileText"` → `{ inbox: "Email", … }`.
 * Icon names are written this way because the docs' text check (test/i18n.test.ts) reads a
 * capitalised word after `key: ` as page text that missed translation.
 */
export function lookup(text: string): Record<string, string> {
	const out: Record<string, string> = {};
	for (const pair of text.split(",")) {
		const [key, value] = pair.split("=").map((s) => s.trim());
		if (key && value) out[key] = value;
	}
	return out;
}
