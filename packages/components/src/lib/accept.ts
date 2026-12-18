/**
 * Does a file match an `accept` list?
 *
 * `accept` is written the way `<input type="file" accept>` takes it — a comma-separated list
 * of three kinds of rule:
 *
 * - an extension, `.pdf` or `.DOCX`, matched on the file's name, letter case ignored
 * - a whole type, `image/*`, matched on everything before the slash
 * - one exact type, `text/csv`
 *
 * The browser applies that list to the file picker by itself. It does **not** apply it to a
 * drop: anything at all can be dragged onto a page, and a zone that says "images only" will
 * take a zip file unless it checks. That is what this is for.
 *
 * An empty `accept` means everything is allowed, the same as leaving the attribute off.
 */
export function matchesAccept(file: { name?: string; type?: string }, accept: string): boolean {
	const rules = splitAccept(accept);
	if (rules.length === 0) return true;

	const name = (file.name || "").toLowerCase();
	// A file dragged from some applications arrives with no type at all. Only an extension
	// rule can speak for it; a type rule has nothing to compare and does not match.
	const type = (file.type || "").toLowerCase();
	const group = type.slice(0, type.indexOf("/") + 1);

	return rules.some((rule) => {
		if (rule.startsWith(".")) return name.endsWith(rule);
		if (rule.endsWith("/*")) return !!group && rule.slice(0, -1) === group;
		return !!type && rule === type;
	});
}

/** The rules in an `accept` list, lowercased, with the empty pieces of `"a,,b,"` dropped. */
export function splitAccept(accept: string): string[] {
	if (!accept) return [];
	return accept
		.split(",")
		.map((rule) => rule.trim().toLowerCase())
		.filter((rule) => rule.length > 0);
}

/**
 * The files of a drop, split into the ones the zone will take and the ones it will not.
 *
 * `multiple` is applied after the filter rather than before it, so dropping a picture and a
 * zip file on a single-file image zone keeps the picture — taking the zip, finding it is not
 * allowed and ending up with nothing would be the wrong half of the drop.
 */
export function partitionFiles<T extends { name?: string; type?: string }>(
	files: ArrayLike<T> | null | undefined,
	accept: string,
	multiple = true,
): { taken: T[]; refused: T[] } {
	const all: T[] = files ? Array.prototype.slice.call(files) : [];
	const allowed = all.filter((file) => matchesAccept(file, accept));
	const refused = all.filter((file) => !matchesAccept(file, accept));
	const taken = multiple ? allowed : allowed.slice(0, 1);
	return { taken, refused };
}

/**
 * Can a drag that is still in flight be allowed, judging only by the types the browser is
 * willing to hand over before it lands?
 *
 * During a drag there are types but no names, so an extension rule has nothing to read.
 * This therefore only decides *against* a drag when every item has a type and none of them
 * matches: an item with no type is left to the drop itself, which has the name.
 */
export function dragAllowed(types: ReadonlyArray<string>, accept: string): boolean {
	if (splitAccept(accept).length === 0) return true;
	const known = types.filter((type) => !!type);
	if (known.length === 0) return true;
	return known.some((type) => matchesAccept({ name: "", type }, accept));
}
