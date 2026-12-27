/**
 * Monaco, built as its own bundle (public/assets/monaco-<hash>/monaco.js + monaco.css) by
 * tools/build.ts. The docs app loads it on demand the first time an editor is shown,
 * so the 3 MB editor never slows down the first page load.
 *
 * Only the core editor is included (editor.api.js, not editor.main.js, which registers every
 * built-in language): the docs edit Imba, whose grammar is registered here.
 *
 * monaco-editor 0.58 declares the global MonacoEnvironment itself and maps its exports as
 * "monaco-editor/<path under esm/vs>", so neither is spelled out here.
 */
import * as monaco from "monaco-editor/editor/editor.api.js";
import { theme as imbaDark } from "./imba-dark-theme.imba";
import { configuration, grammar } from "./imba-language.imba";

const here = new URL(".", import.meta.url);

globalThis.MonacoEnvironment = {
	getWorker: () => new Worker(new URL("editor.worker.js", here), { type: "module" }),
};

// Monaco rejects internal promises with "Canceled" when an editor is disposed (switching tabs).
globalThis.addEventListener("unhandledrejection", (event: PromiseRejectionEvent) => {
	if (event.reason?.name === "Canceled" || event.reason?.message === "Canceled") event.preventDefault();
});

monaco.languages.register({ id: "imba", extensions: [".imba"], aliases: ["Imba", "imba"] });
monaco.languages.setMonarchTokensProvider("imba", grammar as any);
monaco.languages.setLanguageConfiguration("imba", configuration as any);
monaco.editor.defineTheme("imba-dark", imbaDark.toMonaco());
monaco.editor.defineTheme("imba-light", {
	base: "vs",
	inherit: true,
	rules: [
		{ token: "tag", foreground: "8a5a00" },
		{ token: "tag.name", foreground: "8a5a00" },
		{ token: "tag.attribute", foreground: "0b5cad" },
		{ token: "string", foreground: "1f7a3d" },
		{ token: "keyword", foreground: "b4232a" },
		{ token: "comment", foreground: "757575" }, // 7a7a7a was 4.3:1 on white, under the 4.5 axe asks for
		{ token: "number", foreground: "8a3ffc" },
		{ token: "boolean", foreground: "8a3ffc" },
	],
	colors: {},
});

export { monaco };
