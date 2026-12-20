/**
 * The component library as an installable package, on GitHub Packages (npm registry):
 *
 *   bun run package:pack       writes dist/illogikal-simba-<version>.tgz (what would be published)
 *   bun run package:publish    publishes it; needs NPM_CONFIG_TOKEN, a GitHub token with write:packages
 *
 * GitHub Packages only takes packages scoped to the repo's owner, so it is published as
 * @illogikal/simba. Apps install it under its plain name, so every import stays
 * 'simba/…' (see the Get started page):
 *
 *   bun add simba@npm:@illogikal/simba
 *
 * In the workspace the package stays `simba` (packages/components); the published
 * copy only differs in its name, its registry and having no devDependencies. Bump `version`
 * in packages/components/package.json before publishing.
 */
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

export const PACKAGE_NAME = "@illogikal/simba";
const REGISTRY = "https://npm.pkg.github.com";

const root = resolve(import.meta.dir, "..");
const lib = join(root, "packages/components");
const dist = join(root, "dist");

function run(cmd: string[], cwd: string): string {
	const result = Bun.spawnSync(cmd, { cwd, stdout: "pipe", stderr: "inherit" });
	const out = result.stdout.toString();
	if (result.exitCode !== 0) {
		process.stdout.write(out);
		throw new Error(`\`${cmd.join(" ")}\` failed (exit ${result.exitCode})`);
	}
	return out;
}

/**
 * Spectrum's workflow icons, copied into the package under their plain names (Edit.svg), with
 * an index.json beside them. They ship with the library so an app can serve `/icons` from
 * node_modules and draw icons with no server of its own and nothing to fetch from the web.
 */
export function copyIcons(into: string): string[] {
	const from = join(lib, "node_modules/@adobe/spectrum-css-workflow-icons/dist/assets/svg");
	const pattern = /^S2_Icon_([A-Za-z0-9]+)_20_N\.svg$/;
	mkdirSync(into, { recursive: true });
	const names: string[] = [];
	for (const file of readdirSync(from).sort()) {
		const name = pattern.exec(file)?.[1];
		if (!name) continue;
		cpSync(join(from, file), join(into, `${name}.svg`));
		names.push(name);
	}
	writeFileSync(join(into, "index.json"), `${JSON.stringify(names)}\n`);
	return names;
}

/** Builds the package tarball into dist/ and returns its path. */
export function pack(): string {
	const pkg = JSON.parse(readFileSync(join(lib, "package.json"), "utf8"));
	const stage = mkdtempSync(join(tmpdir(), "isn-package-"));
	try {
		for (const entry of ["src", "bun-plugin.ts"]) cpSync(join(lib, entry), join(stage, entry), { recursive: true });
		copyIcons(join(stage, "icons"));
		const { private: _, devDependencies: __, ...rest } = pkg;
		// `catalog:` versions live in the root package.json; the package is packed outside the
		// workspace, so write the versions themselves
		const catalog = JSON.parse(readFileSync(join(lib, "../../package.json"), "utf8")).workspaces.catalog;
		for (const [name, version] of Object.entries(rest.dependencies ?? {})) {
			if (version !== "catalog:") continue;
			if (!catalog?.[name]) throw new Error(`${name} is "catalog:" but has no version in the root catalog`);
			rest.dependencies[name] = catalog[name];
		}
		writeFileSync(
			join(stage, "package.json"),
			`${JSON.stringify(
				{
					...rest,
					name: PACKAGE_NAME,
					repository: {
						type: "git",
						url: "git+https://github.com/illogikal/simba.git",
						directory: "packages/components",
					},
					publishConfig: { registry: REGISTRY },
				},
				null,
				"\t",
			)}\n`,
		);
		writeFileSync(
			join(stage, "README.md"),
			`# simba\n\nImba components styled by Adobe Spectrum CSS, each with a mobx-state-tree store.\n\nInstall under its plain name, so imports stay \`simba/…\`:\n\n    bun add simba@npm:${PACKAGE_NAME}\n\nSee the docs site's Get started page (repo: illogikal/simba) for the registry setup and the build plugin (\`simba/bun-plugin\`).\n`,
		);
		mkdirSync(dist, { recursive: true });
		const out = run(["bun", "pm", "pack", "--destination", dist, "--quiet"], stage).trim();
		const tarball = out.split("\n").pop()!.trim();
		return tarball.startsWith("/") ? tarball : join(dist, tarball);
	} finally {
		rmSync(stage, { recursive: true, force: true });
	}
}

if (import.meta.main) {
	const tarball = pack();
	console.log(`packed ${tarball.replace(`${root}/`, "")}`);
	if (process.argv.includes("--publish")) {
		if (!process.env.NPM_CONFIG_TOKEN) {
			console.error("NPM_CONFIG_TOKEN is not set: a GitHub token with write:packages is needed to publish");
			process.exit(1);
		}
		run(["bun", "publish", tarball, "--registry", REGISTRY], root);
		console.log(`published ${PACKAGE_NAME} to ${REGISTRY}`);
	}
}
