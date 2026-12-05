/**
 * Development: builds the docs (and rebuilds the app when src/ changes), runs the
 * server with `bun --watch`, and the open page reloads itself after each rebuild.
 */
import { existsSync, watch } from "node:fs";
import { join, resolve } from "node:path";
import { buildApp, buildMonaco } from "./build";

const root = resolve(import.meta.dir, "..");

await buildApp({ dev: true }).catch((error) => console.error(error.message));
if (!existsSync(join(root, "public/assets/monaco/monaco.js"))) {
	await buildMonaco({ dev: true }).catch((error) => console.error(error.message));
}

let timer: Timer | undefined;
watch(join(root, "src"), { recursive: true }, (_event, file) => {
	clearTimeout(timer);
	timer = setTimeout(async () => {
		try {
			// the editor bundle only changes when its own files do
			if (file && /^editor[\\/](monaco\.ts|imba-(grammar|language|dark-theme)\.imba)$/.test(file)) {
				await buildMonaco({ dev: true });
			}
			await buildApp({ dev: true });
		} catch (error: any) {
			console.error(error.message);
		}
	}, 100);
});

const server = Bun.spawn(["bun", "--watch", "server.ts"], {
	cwd: root,
	stdio: ["inherit", "inherit", "inherit"],
	env: { ...process.env, NODE_ENV: process.env.NODE_ENV || "development" },
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
	process.on(signal, () => {
		server.kill(signal);
		process.exit(0);
	});
}

await server.exited;
