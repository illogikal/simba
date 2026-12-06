/**
 * Adds a component: `bun run new <name> [--spectrum <package>]`, e.g. `bun run new checkbox`.
 *
 * - installs `@spectrum-css/<package>` (default: the name without dashes) in both workspaces
 * - adds it to SOURCES in tools/spectrum-to-imba.ts and generates
 *   `<name>.styles.imba`, with a Local styles section for the tag's own rules
 * - writes the tag, its store, its docs spec and its preview, exports the tag from index.imba
 *   and regenerates the docs registry (`bun run registry`)
 * - regenerates the TypeScript types (`bun run types`)
 *
 * Then: render the tag from `store`, add the fields and their docs, and run `bun run check`.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const lib = join(root, "packages/components");
const docs = join(root, "apps/docs");

const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith("--"));
const spectrumIndex = args.indexOf("--spectrum");
if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
	console.error("usage: bun run new <kebab-case-name> [--spectrum <@spectrum-css package name>]");
	process.exit(1);
}
const pkgName = spectrumIndex >= 0 ? args[spectrumIndex + 1] : name.replaceAll("-", "");
const pkg = `@spectrum-css/${pkgName}`;
const Tag = name.replace(/(^|-)([a-z0-9])/g, (_m, _d, c: string) => c.toUpperCase());
const camel = Tag[0]!.toLowerCase() + Tag.slice(1);
const CONST = name.toUpperCase().replaceAll("-", "_");
const title = name.replaceAll("-", " ");
const Title = title[0]!.toUpperCase() + title.slice(1);

const libDir = join(lib, "src/components", name);
const docsDir = join(docs, "src/components", name);
if (existsSync(libDir)) {
	console.error(`${name} already exists (${libDir})`);
	process.exit(1);
}

function run(cmd: string[], cwd: string) {
	console.log(`$ ${cmd.join(" ")}   (${cwd.replace(`${root}/`, "")})`);
	const result = Bun.spawnSync(cmd, { cwd, stdio: ["inherit", "inherit", "inherit"] });
	if (result.exitCode !== 0) process.exit(result.exitCode ?? 1);
}

function edit(file: string, change: (text: string) => string) {
	const text = readFileSync(file, "utf8");
	const next = change(text);
	if (next === text) throw new Error(`could not update ${file}`);
	writeFileSync(file, next);
}

/** Inserts `line` after the last line that matches `after`. */
function insertAfterLast(text: string, after: RegExp, line: string): string {
	const lines = text.split("\n");
	const index = lines.findLastIndex((l) => after.test(l));
	if (index < 0) return text;
	lines.splice(index + 1, 0, line);
	return lines.join("\n");
}

// 1. Spectrum's CSS package, in the library (styles) and the docs (metadata for the mods panel)
const pkgDir = join(lib, "node_modules", pkg);
if (!existsSync(pkgDir)) {
	run(["bun", "add", "-d", pkg], lib);
	run(["bun", "add", "-d", pkg], docs);
}
const themes = existsSync(join(pkgDir, "dist/themes/express.css")) ? ', "dist/themes/express.css"' : "";
const hasMetadata = existsSync(join(pkgDir, "metadata.json"));

// 2. its styles
edit(join(root, "tools/spectrum-to-imba.ts"), (text) =>
	text.replace(
		/(export const SOURCES: StyleSource\[\] = \[[\s\S]*?)\n\];/,
		`$1\n\t{\n\t\tout: "src/components/${name}/${name}.styles.imba",\n\t\ttitle: "Spectrum ${title}",\n\t\tpackage: "${pkg}",\n\t\tfiles: ["dist/index.css"${themes}],\n\t},\n];`,
	),
);
mkdirSync(libDir, { recursive: true });
mkdirSync(docsDir, { recursive: true });
run(["bun", "run", "styles"], root);
const stylesFile = join(libDir, `${name}.styles.imba`);
writeFileSync(
	stylesFile,
	`${readFileSync(stylesFile, "utf8")}
# ==== Local styles of the ${Tag} tag (kept by \`bun run styles\`) ====
#
# Everything the ${Tag} adds to Spectrum. Spectrum's own rules are above.

global css .isn-${Tag}
	display: inline-block
`,
);

// 3. the store and the tag
writeFileSync(
	join(libDir, `${name}.store.imba`),
	`import { types } from 'mobx-state-tree'
import { storeActions } from '../../lib/store-tag'

export const ${CONST}_SIZES = ['S', 'M', 'L', 'XL']

# Everything a ${Tag} shows. Add a field per attribute; \`<${Tag} size='L'>\` sets it.
export const ${Tag}Store = types.model('${Tag}Store', {
	size: types.optional(types.enumeration('${Tag}Size', ${CONST}_SIZES), 'M')
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get size_class
			"spectrum-${Tag}--size{store.size}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ${Tag}Store from loose values (invalid ones are dropped instead of throwing).
export def create${Tag}Store values = {}
	const store = ${Tag}Store.create!
	store.update(values)
	store
`,
);
writeFileSync(
	join(libDir, `${name}.imba`),
	`# All of the ${Tag}'s styles: Spectrum's ${title} CSS, copied into Imba by \`bun run styles\`,
# and the tag's own rules in the file's "Local styles" section.
import './${name}.styles'
import { ${Tag}Store } from './${name}.store'
import { connectStore, watchStore, unwatchStore } from '../../lib/store-tag'

export * from './${name}.store'

# Spectrum ${title}. All of its data lives in a ${Tag}Store (${name}.store.imba):
# <${Tag} size='L'> "Label"  or  <${Tag} store=my_store>
export tag ${Tag}
	def createStore
		${Tag}Store.create!

	def mount
		watchStore(self, do imba.commit!)

	def unmount
		unwatchStore(self)

	<self.isn-${Tag}.spectrum-${Tag}.{store.size_class}>
		<slot> store.label

connectStore(${Tag}, ${Tag}Store)
`,
);
edit(join(lib, "src/index.imba"), (text) =>
	insertAfterLast(text, /^export \* from '\.\/components\//, `export * from './components/${name}/${name}'`),
);

// 4. its docs page
writeFileSync(
	join(docsDir, `${name}.docs.ts`),
	`${hasMetadata ? `import metadata from "${pkg}/metadata.json";\n` : ""}import type { DocSpec } from "../../docs/spec";

export const ${camel}Docs: DocSpec = {
	id: "${name}",
	name: "${Title}",
	tag: "${Tag}",
	importFrom: "imba-spectrum-next/${name}",
	description: "What the ${title} is for, in one or two sentences.",
	spectrum: {
		package: "${pkg}",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-${name}--docs",
	},
	props: {
		size: {
			type: "enum",
			default: "M",
			group: "Appearance",
			options: [
				{ value: "S", label: "Small" },
				{ value: "M", label: "Medium" },
				{ value: "L", label: "Large" },
				{ value: "XL", label: "Extra large" },
			],
			description: "Size of the ${title}.",
		},
		label: {
			type: "string",
			default: "${Title}",
			group: "Content",
			description: "Text of the ${title}.",
		},
	},
	presets: [{ name: "Default", values: {} }],
	mods: ${hasMetadata ? "(metadata as { modifiers: string[] }).modifiers" : "[]"},
};
`,
);
writeFileSync(
	join(docsDir, `${name}.preview.imba`),
	`import { ${Tag}, ${Tag}Store } from 'imba-spectrum-next/${name}'

# Renders a ${Tag} for the docs from the playground's values (see ${name}.docs.ts),
# carried into the tag by one ${Tag}Store.
export tag ${Tag}Preview
	prop values = {}
	prop style_text = ''

	store = ${Tag}Store.create!

	def render
		store.update(values)
		<self>
			<${Tag} store=store style=style_text>
`,
);
run(["bun", "run", "registry"], root);

// 5. types, formatting
run(["bun", "run", "types"], root);
run(["bunx", "biome", "check", "--write", "apps/docs/src", "tools/spectrum-to-imba.ts"], root);

console.log(`
${Tag} added:
  packages/components/src/components/${name}/   ${name}.imba, ${name}.store.imba, ${name}.styles.imba
  apps/docs/src/components/${name}/             ${name}.docs.ts, ${name}.preview.imba
Next: render the tag from \`store\` (Spectrum's markup: ${pkg}'s docs), add its fields to the store
and their docs to ${name}.docs.ts, then \`bun run types && bun run check\`. Page: /components/${name}`);
