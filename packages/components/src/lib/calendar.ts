/**
 * The date arithmetic behind the DatePicker's calendar: parsing and writing plain `YYYY-MM-DD`
 * days, stepping months, and laying a month out as the weeks a calendar draws.
 *
 * Everything here works in calendar days, not instants: a day is the date somebody wrote on a
 * form, so it carries no time and no zone, and is held as a `YYYY-MM-DD` string. Inside, a day
 * is a UTC `Date` at midnight, which makes the arithmetic the same everywhere in the world —
 * a local-midnight `Date` moves a day either way across a daylight-saving change.
 */

export type Day = {
	/** the day itself, `YYYY-MM-DD` */
	iso: string;
	/** the number drawn in the cell */
	date: number;
	/** belongs to the month before or after the one on show */
	outside: boolean;
};

const DAY = 86_400_000;

/** A `YYYY-MM-DD` day as a UTC Date, or null when it isn't one. */
export function parseDay(text: string): Date | null {
	const match = /^(\d{4})-(\d{2})-(\d{2})/.exec((text ?? "").trim());
	if (!match) return null;
	const [, year, month, day] = match as unknown as [string, string, string, string];
	const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
	// a date that rolled over (2026-02-31) is not the day that was written
	if (date.getUTCMonth() !== Number(month) - 1 || date.getUTCDate() !== Number(day)) return null;
	return Number.isNaN(date.getTime()) ? null : date;
}

/** A UTC Date as `YYYY-MM-DD`. */
export function toDay(date: Date): string {
	return date.toISOString().slice(0, 10);
}

/** Today, as the browser's own clock reads it — the local day, not the UTC one. */
export function todayDay(now: Date = new Date()): string {
	return toDay(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

export function addDays(date: Date, days: number): Date {
	return new Date(date.getTime() + days * DAY);
}

/** Months step by calendar: the 31st of a month with a shorter one after it lands on its last day. */
export function addMonths(date: Date, months: number): Date {
	const year = date.getUTCFullYear();
	const month = date.getUTCMonth() + months;
	const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
	return new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), last)));
}

export function startOfMonth(date: Date): Date {
	return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
}

/** Days apart, counted in whole days (negative when `a` is the later one). */
export function daysBetween(a: Date, b: Date): number {
	return Math.round((b.getTime() - a.getTime()) / DAY);
}

export function sameDay(a: Date | null, b: Date | null): boolean {
	return !!a && !!b && a.getTime() === b.getTime();
}

export function isBefore(a: Date, b: Date): boolean {
	return a.getTime() < b.getTime();
}

/**
 * Which day a week starts on in a language: 0 for Sunday, 1 for Monday. Modern browsers know
 * (`Intl.Locale`'s week info); where they don't, Monday is the answer for most of the world,
 * and the languages that start on Sunday are listed.
 */
const SUNDAY_FIRST = new Set(["en-US", "en-CA", "en-AU", "ja", "he", "pt-BR", "ko", "zh-TW"]);

export function firstDayOfWeek(locale?: string): number {
	try {
		const resolved = new Intl.Locale(locale || Intl.DateTimeFormat().resolvedOptions().locale);
		// `getWeekInfo()` in newer browsers, `weekInfo` in slightly older ones
		const info =
			typeof (resolved as { getWeekInfo?: () => { firstDay: number } }).getWeekInfo === "function"
				? (resolved as { getWeekInfo: () => { firstDay: number } }).getWeekInfo()
				: (resolved as { weekInfo?: { firstDay: number } }).weekInfo;
		// Intl counts Monday as 1 and Sunday as 7; a calendar column counts Sunday as 0
		if (info?.firstDay) return info.firstDay % 7;
		const tag = resolved.toString();
		return SUNDAY_FIRST.has(tag) || SUNDAY_FIRST.has(tag.split("-")[0] ?? "") ? 0 : 1;
	} catch {
		return 1;
	}
}

/**
 * A month as the weeks a calendar draws: whole weeks, starting on the week's own first day,
 * with the days either side of the month marked `outside`. Always six rows, so a calendar
 * doesn't change height from one month to the next.
 */
export function monthWeeks(month: Date, weekStart = 1): Day[][] {
	const first = startOfMonth(month);
	const lead = (first.getUTCDay() - weekStart + 7) % 7;
	const start = addDays(first, -lead);
	const weeks: Day[][] = [];
	for (let week = 0; week < 6; week++) {
		const days: Day[] = [];
		for (let day = 0; day < 7; day++) {
			const date = addDays(start, week * 7 + day);
			days.push({
				iso: toDay(date),
				date: date.getUTCDate(),
				outside: date.getUTCMonth() !== first.getUTCMonth(),
			});
		}
		weeks.push(days);
	}
	return weeks;
}

/** The week's days as a reader's own language writes them, narrow ('M') and long ('Monday'). */
export function weekdayNames(locale: string | undefined, weekStart: number): { short: string; long: string }[] {
	const narrow = new Intl.DateTimeFormat(locale || undefined, { weekday: "narrow", timeZone: "UTC" });
	const long = new Intl.DateTimeFormat(locale || undefined, { weekday: "long", timeZone: "UTC" });
	// 2024-01-07 is a Sunday, so day 0 of the week is where the walk starts
	const sunday = new Date(Date.UTC(2024, 0, 7));
	return Array.from({ length: 7 }, (_, at) => {
		const date = addDays(sunday, (weekStart + at) % 7);
		return { short: narrow.format(date), long: long.format(date) };
	});
}

/** A month's own name and year, as the reader's language writes them ("March 2027"). */
export function monthName(month: Date, locale?: string): string {
	return new Intl.DateTimeFormat(locale || undefined, { month: "long", year: "numeric", timeZone: "UTC" }).format(
		month,
	);
}

/** A day written out for a page to read ("Monday, 1 March 2027"). */
export function dayName(day: Date, locale?: string): string {
	return new Intl.DateTimeFormat(locale || undefined, { dateStyle: "full", timeZone: "UTC" }).format(day);
}

/** `HH:MM` (24-hour, as `<input type="time">` gives it) → `{ hours, minutes }`, or null. */
export function parseTime(text: string): { hours: number; minutes: number } | null {
	const match = /^(\d{2}):(\d{2})(?::\d{2})?$/.exec(text || "");
	if (!match) return null;
	const hours = Number(match[1]);
	const minutes = Number(match[2]);
	return hours < 24 && minutes < 60 ? { hours, minutes } : null;
}

/**
 * A time of day written the short way the reader's own language writes it ("14:30", "2:30 PM").
 * Empty for anything that isn't `HH:MM`.
 */
export function shortTime(text: string, locale?: string): string {
	const time = parseTime(text);
	if (!time) return "";
	const date = new Date(Date.UTC(2024, 0, 1, time.hours, time.minutes));
	return new Intl.DateTimeFormat(locale || undefined, { timeStyle: "short", timeZone: "UTC" }).format(date);
}

/** Minutes since midnight for `HH:MM`, or null. */
export function minutesOf(text: string): number | null {
	const time = parseTime(text);
	return time ? time.hours * 60 + time.minutes : null;
}

/** `HH:MM` for minutes since midnight, wrapping round the day either way. */
export function timeOfMinutes(total: number): string {
	const day = 24 * 60;
	const minutes = ((Math.round(total) % day) + day) % day;
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

/**
 * A time as somebody types it, read into `HH:MM` (24-hour), or "" when it isn't a time.
 *
 * Takes what a field is likely to be given: `14:30`, `1430`, `9.30`, `9h30`, `14`, `2pm`,
 * `2:30 pm`, `2:30 p.m.`, and the way the reader's own language writes one, which is what the
 * field shows after a pick (`2:30 PM`, `14:30`, `午後2:30`, `下午2:30`). Twelve-hour times need
 * their AM/PM to mean anything past 12; `12am` is midnight and `12pm` noon.
 */
export function readTime(text: string): string {
	let typed = (text || "").trim().toLowerCase().replace(/\s+/g, " ");
	if (!typed) return "";
	// the markers a twelve-hour time carries, in the languages the docs ship in
	let half: "am" | "pm" | null = null;
	const pm = /(p\.?\s?m\.?|午後|下午|晚上|nachm\.?)/;
	const am = /(a\.?\s?m\.?|午前|上午|早上|vorm\.?)/;
	if (pm.test(typed)) half = "pm";
	else if (am.test(typed)) half = "am";
	typed = typed
		.replace(pm, "")
		.replace(am, "")
		.replace(/\s?(uhr|h)$/, "")
		.trim();
	let hours: number;
	let minutes: number;
	const parts = typed.match(/^(\d{1,2})(?:\s?[:.h]\s?(\d{2}))?$/);
	const packed = typed.match(/^(\d{1,2})(\d{2})$/);
	if (parts) {
		hours = Number(parts[1]);
		minutes = parts[2] === undefined ? 0 : Number(parts[2]);
	} else if (packed) {
		hours = Number(packed[1]);
		minutes = Number(packed[2]);
	} else return "";
	if (minutes > 59) return "";
	if (half) {
		if (hours < 1 || hours > 12) return "";
		hours = (hours % 12) + (half === "pm" ? 12 : 0);
	} else if (hours > 23) return "";
	return timeOfMinutes(hours * 60 + minutes);
}

/** A day written the short way a field shows it ("01/03/2027"), in the reader's own order. */
export function shortDay(day: Date, locale?: string): string {
	return new Intl.DateTimeFormat(locale || undefined, { dateStyle: "short", timeZone: "UTC" }).format(day);
}
