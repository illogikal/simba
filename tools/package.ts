/**
 * The component library as an installable package, on GitHub Packages (npm registry):
 *
 *   bun run package:pack       writes dist/illogikal-imba-spectrum-next-<version>.tgz (what would be published)
 *   bun run package:publish    publishes it; needs NPM_CONFIG_TOKEN, a GitHub token with write:packages
 *
 * GitHub Packages only takes packages scoped to the repo's owner, so it is published as
 * @illogikal/imba-spectrum-next. Apps install it under its plain name, so every import stays
 * 'imba-spectrum-next/…' (see the Get started page):
 *
 *   bun add imba-spectrum-next@npm:@illogikal/imba-spectrum-next
 *
 * In the workspace the package stays `imba-spectrum-next` (packages/components); the published
 * copy only differs in its name, its registry and having no devDependencies. Bump `version`
 * in packages/components/package.json before publishing.
 */
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

export const PACKAGE_NAME = "@illogikal/imba-spectrum-next";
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

/** Builds the package tarball into dist/ and returns its path. */
export function pack(): string {
	const pkg = JSON.parse(readFileSync(join(lib, "package.json"), "utf8"));
	const stage = mkdtempSync(join(tmpdir(), "isn-package-"));
	try {
		for (const entry of ["src", "bun-plugin.ts"]) cpSync(join(lib, entry), join(stage, entry), { recursive: true });
		const { private: _, devDependencies: __, ...rest } = pkg;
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
			`# imba-spectrum-next\n\nImba components styled by Adobe Spectrum CSS, each with a mobx-state-tree store.\n\nInstall under its plain name, so imports stay \`imba-spectrum-next/…\`:\n\n    bun add imba-spectrum-next@npm:${PACKAGE_NAME}\n\nSee the docs site's Get started page (repo: illogikal/simba) for the registry setup and the build plugin (\`imba-spectrum-next/bun-plugin\`).\n`,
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
