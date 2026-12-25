/**
 * The eight ABO/Rh blood groups.
 *
 * Biology, so this is another pack with nothing to go stale. The order is the conventional one —
 * by ABO group, positive before negative — rather than alphabetical, which would put AB- first
 * and reads as an error to anyone who knows the list.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "ABO and Rh blood group systems",
	url: "https://www.who.int/health-topics/blood-transfusion-safety",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "fixed",
};

export const BLOOD_TYPES: readonly Entry[] = [
	{ value: "O+", label: "O positive" },
	{ value: "O-", label: "O negative" },
	{ value: "A+", label: "A positive" },
	{ value: "A-", label: "A negative" },
	{ value: "B+", label: "B positive" },
	{ value: "B-", label: "B negative" },
	{ value: "AB+", label: "AB positive" },
	{ value: "AB-", label: "AB negative" },
];

export function bloodTypeOptions(o: PackOptions = {}): string {
	return toOptions(BLOOD_TYPES, { sort: false, ...o });
}
