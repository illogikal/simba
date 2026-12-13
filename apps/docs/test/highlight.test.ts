import { describe, expect, test } from "bun:test";
import { generateCode } from "../src/docs/codegen";
import { highlight, type Language, languageFor, type Token } from "../src/docs/highlight";
import { loadAllDocs } from "../src/docs/registry";
import { defaults } from "../src/docs/spec";

const docs = await loadAllDocs();

const LANGUAGES: Language[] = ["imba", "ts", "html", "css", "toml", "yaml", "ini", "shell", "text"];
const kinds = (tokens: Token[]) => tokens.filter((t) => t.kind).map((t) => `${t.kind}:${t.text}`);

describe("highlight", () => {
	test("loses no text: the tokens join back into the code, for any input", () => {
		const pieces = [
			"<Button",
			">",
			"'",
			'"',
			"#",
			" # x",
			"\n",
			"\t",
			"{",
			"}",
			"[",
			"--mod-x:1px",
			"=",
			"@click",
			"import",
			"def",
			"//",
			"/*",
			"*/",
			"`",
			"$",
			"${X}",
			"<!--",
			"-->",
			"x:",
			" ",
			"é",
			"\\",
			"123",
		];
		for (let i = 0; i < 3000; i++) {
			let code = "";
			for (let j = 0; j < 1 + (i % 17); j++) code += pieces[(i * 7 + j * 13) % pieces.length];
			for (const language of LANGUAGES)
				expect(
					highlight(code, language)
						.map((t) => t.text)
						.join(""),
				).toBe(code);
		}
	});

	test("the language comes from a CodeBlock's title", () => {
		expect(languageFor("Terminal")).toBe("shell");
		expect(languageFor("src/app.imba")).toBe("imba");
		expect(languageFor("tools/build-client.ts")).toBe("ts");
		expect(languageFor("public/index.html")).toBe("html");
		expect(languageFor("bunfig.toml")).toBe("toml");
		expect(languageFor(".yarnrc.yml")).toBe("yaml");
		expect(languageFor(".npmrc")).toBe("ini");
		expect(languageFor("my-theme.css")).toBe("css");
		expect(languageFor("Use a component")).toBe("text");
	});

	test("an unknown language is shown plain instead of throwing", () => {
		const code = "body { color: red }";
		// a title with no language, and a language this file doesn't know
		expect(highlight(code, "text")).toEqual([{ text: code }]);
		expect(highlight(code, "rust" as Language)).toEqual([{ text: code }]);
		expect(highlight("", "css")).toEqual([]);
	});

	test("CSS: custom properties, values, selectors and comments", () => {
		const code =
			".spectrum--dark.spectrum--dark {\n\t/* note */\n\t--spectrum-gray-50: #111111;\n\tcolor: var(--x);\n}";
		expect(kinds(highlight(code, "css"))).toEqual([
			"type:.spectrum--dark",
			"type:.spectrum--dark",
			"comment:/* note */",
			"property:--spectrum-gray-50",
			"number:#111111",
			"property:color",
			"function:var",
			"property:--x",
		]);
	});

	test("Imba: keywords, strings, comments, tags and their attributes", () => {
		const code =
			"import { Button } from 'x'\n# note\n\t#timer = null\n\t<Button variant='negative' disabled @click=save [--mod-a:4px]> \"Go\"";
		const found = kinds(highlight(code, "imba"));
		for (const t of [
			"keyword:import",
			"string:'x'",
			"comment:# note",
			"tag:<Button",
			"attribute:variant",
			"attribute:disabled",
			"attribute:@click",
			"property:--mod-a",
			"number:4px",
			"tag:>",
			'string:"Go"',
		]) {
			expect(found).toContain(t);
		}
		expect(found.join(" ")).not.toContain("#timer"); // a private field, not a comment
	});

	test("every component's generated code highlights as Imba", () => {
		for (const spec of docs) {
			const found = kinds(highlight(generateCode(spec, defaults(spec)), "imba"));
			expect(found).toContain("keyword:import");
			expect(found).toContain(`function:create${spec.tag}Store`);
			expect(found).toContain(`tag:<${spec.tag}`);
			expect(found).toContain("attribute:store");
		}
	});

	test("config and shell", () => {
		expect(kinds(highlight('[install.scopes]\n"@x" = { url = "u" }', "toml"))).toEqual([
			"type:[install.scopes]",
			'property:"@x"',
			"property:url",
			'string:"u"',
		]);
		expect(kinds(highlight("bun add x --dev # y", "shell"))).toEqual(["function:bun", "keyword:--dev", "comment:# y"]);
		expect(kinds(highlight("//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}", "ini"))).toEqual([
			"property://npm.pkg.github.com/:_authToken",
			"keyword:${GITHUB_TOKEN}",
		]);
	});
});
