/**
 * Adds a component: `bun run new <name> [--spectrum <package> | --local]`, e.g.
 * `bun run new checkbox`.
 *
 * - installs `@spectrum-css/<package>` (default: the name without dashes) in both workspaces,
 *   with its version in the root catalog — unless `--local` says Spectrum has no CSS for this
 *   one, in which case the styles file is the tag's own rules and nothing else
 * - adds it to SOURCES in tools/spectrum-to-imba.ts and generates
 *   `<name>.styles.imba`, with a Local styles section for the tag's own rules
 * - writes the tag, its store, its docs spec and its preview, and regenerates the lists of
 *   components (`bun run registry`: the docs registry and index.imba's exports)
 * - regenerates the TypeScript types (`bun run types`)
 *
 * Then: render the tag from `store`, add the fields and their docs, and run `bun run check`.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const lib = join(root, "packages/components");
const docs = join(root, "apps/docs");

const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith("--"));
const spectrumIndex = args.indexOf("--spectrum");
// some of what Spectrum designs it has never shipped CSS for: an audio player is one
const local = args.includes("--local");
if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
	console.error("usage: bun run new <kebab-case-name> [--spectrum <@spectrum-css package name> | --local]");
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

/**
 * Rewrites a file, and fails loudly when the change found nothing to change — a scaffold that
 * quietly skips a step leaves a half-made component. `optional` is for the steps that are
 * already done when a component is scaffolded twice (the first run failed, or it is being
 * redone), where no change is the right outcome rather than a mistake.
 */
function edit(file: string, change: (text: string) => string, optional = false) {
	const text = readFileSync(file, "utf8");
	const next = change(text);
	if (next === text) {
		if (optional) return;
		throw new Error(`could not update ${file}`);
	}
	writeFileSync(file, next);
}

// 1. Spectrum's CSS package, in the library (styles) and the docs (metadata for the mods panel).
// Its version is written once, in the root package.json's workspaces.catalog, and both
// workspaces point at it with "catalog:" — one place to bump, one Dependabot PR.
const pkgDir = join(lib, "node_modules", pkg);
if (!local && !existsSync(pkgDir)) {
	run(["bun", "add", "-d", pkg], lib);
	const installed = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8")).version;
	edit(join(root, "package.json"), (text) =>
		text.replace(/(\n\t\t"catalog": \{\n)/, `$1\t\t\t"${pkg}": "^${installed}",\n`),
	);
	for (const workspace of [lib, docs]) {
		edit(join(workspace, "package.json"), (text) =>
			text.includes(`"${pkg}"`)
				? text.replace(new RegExp(`("${pkg.replace("/", "\\/")}": )"[^"]+"`), '$1"catalog:"')
				: text.replace(/("devDependencies": \{\n)/, `$1\t\t"${pkg}": "catalog:",\n`),
		);
	}
	run(["bun", "install"], root);
}
const themes = !local && existsSync(join(pkgDir, "dist/themes/express.css")) ? ', "dist/themes/express.css"' : "";
const hasMetadata = !local && existsSync(join(pkgDir, "metadata.json"));

// 2. its styles
if (!local)
	edit(
		join(root, "tools/spectrum-to-imba.ts"),
		(text) =>
			// a component scaffolded twice (the first run failed, or it is being redone) must not
			// leave two entries behind: the styles would be converted twice to the same file
			text.includes(`src/components/${name}/${name}.styles.imba`)
				? text
				: text.replace(
						/(export const SOURCES: StyleSource\[\] = \[[\s\S]*?)\n\];/,
						`$1\n\t{\n\t\tout: "src/components/${name}/${name}.styles.imba",\n\t\ttitle: "Spectrum ${title}",\n\t\tpackage: "${pkg}",\n\t\tfiles: ["dist/index.css"${themes}],\n\t},\n];`,
					),
		true,
	);
mkdirSync(libDir, { recursive: true });
mkdirSync(docsDir, { recursive: true });
if (!local) run(["bun", "run", "styles"], root);
const stylesFile = join(libDir, `${name}.styles.imba`);
writeFileSync(
	stylesFile,
	`${local ? `# Styles of the ${Tag} tag.\n#\n# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.\n` : readFileSync(stylesFile, "utf8")}
# ==== Local styles of the ${Tag} tag (kept by \`bun run styles\`) ====
#
${local ? `# Everything the ${Tag} is drawn with.` : `# Everything the ${Tag} adds to Spectrum. Spectrum's own rules are above.`}

global css .isn-${Tag}
	display: inline-block
`,
);

// 3. the store and the tag
writeFileSync(
	join(libDir, `${name}.store.imba`),
	`import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const ${CONST}_SIZES = ['S', 'M', 'L', 'XL']

# Everything a ${Tag} shows. Add a field per attribute; \`<${Tag} size='L'>\` sets it.
export const ${Tag}Store = types.model('${Tag}Store', {
	size: types.optional(types.enumeration('${Tag}Size', ${CONST}_SIZES), 'M')
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			"spectrum-${Tag}--size{store.size}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ${Tag}Store from loose values (invalid ones are dropped instead of throwing).
export const create${Tag}Store = storeFactory(${Tag}Store)
`,
);
writeFileSync(
	join(libDir, `${name}.imba`),
	`# All of the ${Tag}'s styles: Spectrum's ${title} CSS, copied into Imba by \`bun run styles\`,
# and the tag's own rules in the file's "Local styles" section.
import './${name}.styles'
import { ${Tag}Store } from './${name}.store'
import { connectStore } from '../../lib/store-tag'

export * from './${name}.store'

# Spectrum ${title}. All of its data lives in a ${Tag}Store (${name}.store.imba):
# <${Tag} size='L'> "Label"  or  <${Tag} store=myStore>
export tag ${Tag}
	<self.isn-${Tag}.spectrum-${Tag}.{store.sizeClass}>
		<slot> store.label

connectStore(${Tag}, ${Tag}Store)
`,
);

// 4. its docs page
writeFileSync(
	join(docsDir, `${name}.docs.ts`),
	`${hasMetadata ? `import metadata from "${pkg}/metadata.json";\n` : ""}import { ${CONST}_SIZES } from "simba/${name}";
import { defineDocs, enumOptions } from "../../docs/spec";

export const ${camel}Docs = defineDocs({
	id: "${name}",
	tag: "${Tag}",
	importFrom: "simba/${name}",
	spectrum: {
		package: "${pkg}",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-${name}--docs",
	},
	props: {
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(${CONST}_SIZES),
		},
		label: {
			type: "string",
			default: "",
			example: "${Title}",
			group: "content",
		},
	},
	presets: [{ id: "default", values: {} }],
	mods: ${hasMetadata ? "(metadata as { modifiers: string[] }).modifiers" : "[]"},
});
`,
);
// its words, in English in every locale (the typecheck and the i18n test need the same keys
// everywhere); translate them in the other languages' files
const localeDir = join(docs, "src/i18n/locales");
const words = `\t\t"${name}": {
			name: "${Title}",
			description: "What the ${title} is for, in one or two sentences.",
			props: {
				size: { description: "Size of the ${title}." },
				label: { description: "Text of the ${title}." },
			},
			presets: { default: "Default" },
		},
`;
const anchor = "\tcomponents: {\n";
for (const file of readdirSync(localeDir).filter((f) => f.endsWith(".ts"))) {
	edit(join(localeDir, file), (locale) => {
		if (!locale.includes(anchor)) throw new Error(`${file}: no \`components: {\` block to add ${name} to`);
		return locale.replace(anchor, `${anchor}${words}`);
	});
}
writeFileSync(
	join(docsDir, `${name}.preview.imba`),
	`import { ${Tag}, ${Tag}Store } from 'simba/${name}'

# Renders a ${Tag} for the docs from the playground's values (see ${name}.docs.ts),
# carried into the tag by one ${Tag}Store.
export tag ${Tag}Preview
	prop values = {}
	prop styleText = ''

	store = ${Tag}Store.create!

	def render
		store.update(values)
		<self>
			<${Tag} store=store style=styleText>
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
  apps/docs/src/i18n/locales/*.ts               its name, descriptions and preset names (English in every language: translate them)
Next: render the tag from \`store\` (Spectrum's markup: ${pkg}'s docs), add its fields to the store
and their docs to ${name}.docs.ts (words in every locale), then \`bun run types && bun run check\`. Page: /components/${name}`);
