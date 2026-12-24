import { describe, expect, test } from "bun:test";
import { dragAllowed, matchesAccept, partitionFiles, splitAccept } from "../src/lib/accept";

const photo = { name: "headland.JPG", type: "image/jpeg" };
const doc = { name: "report.pdf", type: "application/pdf" };
const zip = { name: "everything.zip", type: "application/zip" };
/** dragged out of some applications, a file arrives with no type at all */
const untyped = { name: "notes.pdf", type: "" };

describe("what an accept list allows", () => {
	test("an empty list allows everything, the same as leaving the attribute off", () => {
		expect(matchesAccept(photo, "")).toBe(true);
		expect(matchesAccept(zip, "")).toBe(true);
		expect(splitAccept("")).toEqual([]);
	});

	test("a whole type matches on the half before the slash", () => {
		expect(matchesAccept(photo, "image/*")).toBe(true);
		expect(matchesAccept(doc, "image/*")).toBe(false);
	});

	test("one exact type matches only itself", () => {
		expect(matchesAccept(doc, "application/pdf")).toBe(true);
		expect(matchesAccept(zip, "application/pdf")).toBe(false);
	});

	test("an extension is matched on the name, in either letter case", () => {
		expect(matchesAccept(photo, ".jpg")).toBe(true);
		expect(matchesAccept(photo, ".JPG")).toBe(true);
		// .jpg is not .jpeg: the rule is what the page wrote, not what it meant
		expect(matchesAccept(photo, ".jpeg")).toBe(false);
	});

	test("a file with no type can still be allowed by an extension rule", () => {
		expect(matchesAccept(untyped, ".pdf")).toBe(true);
		// ...but a type rule has nothing to compare, so it does not match on a guess
		expect(matchesAccept(untyped, "application/pdf")).toBe(false);
		expect(matchesAccept(untyped, "application/*")).toBe(false);
	});

	test("any one rule in the list is enough, and the stray commas are ignored", () => {
		expect(matchesAccept(doc, "image/*, .pdf")).toBe(true);
		expect(splitAccept(" .PDF , ,image/* ,")).toEqual([".pdf", "image/*"]);
	});
});

describe("splitting a drop into what is taken and what is turned away", () => {
	test("a mixed drop is both at once", () => {
		const { taken, refused } = partitionFiles([photo, zip, doc], "image/*,.pdf");
		expect(taken.map((f) => f.name)).toEqual(["headland.JPG", "report.pdf"]);
		expect(refused.map((f) => f.name)).toEqual(["everything.zip"]);
	});

	test("one file at a time keeps the first allowed one, not the first dropped one", () => {
		// dropping a zip and a photo on a single-file image zone should keep the photo —
		// taking the zip, finding it is not allowed and ending up with nothing is the wrong
		// half of the drop
		const { taken, refused } = partitionFiles([zip, photo], "image/*", false);
		expect(taken.map((f) => f.name)).toEqual(["headland.JPG"]);
		expect(refused.map((f) => f.name)).toEqual(["everything.zip"]);
	});

	test("nothing dropped is nothing either way", () => {
		expect(partitionFiles(null, "image/*")).toEqual({ taken: [], refused: [] });
	});
});

describe("deciding about a drag that has not landed yet", () => {
	test("a type the zone takes is allowed, one it does not is not", () => {
		expect(dragAllowed(["image/png"], "image/*")).toBe(true);
		expect(dragAllowed(["application/zip"], "image/*")).toBe(false);
	});

	test("one allowed item among multiple is enough, since the rest are turned away on landing", () => {
		expect(dragAllowed(["application/zip", "image/png"], "image/*")).toBe(true);
	});

	test("an item with no type is left to the drop, which has its name to read", () => {
		expect(dragAllowed([""], ".pdf")).toBe(true);
		expect(dragAllowed(["", "application/zip"], "image/*")).toBe(false);
	});

	test("a zone with no accept list allows every drag", () => {
		expect(dragAllowed(["application/zip"], "")).toBe(true);
		expect(dragAllowed([], "image/*")).toBe(true);
	});
});
