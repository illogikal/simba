/**
 * English, the default language and the source of every key. Another language copies this
 * file and translates the values (see ../index.ts). `%{name}` is a placeholder; plural texts
 * have `one`/`other`; `code` and [link](/path) markup in text is rendered by docs/rich.imba.
 */
export default {
	guides: {
		getStarted: "Get started",
		preview: "Preview components",
		variables: "CSS variables",
		colors: "Color studio",
	},
	app: {
		pageTitle: "%{name} · imba-spectrum-next",
		components: "Components",
		guides: "Guides",
		siteNav: "Site",
		home: {
			description:
				"Imba components styled by Adobe Spectrum. Each component is three Imba files: the tag, Spectrum's CSS copied into Imba (.styles.imba) and a mobx-state-tree store with all of its data (.store.imba). Its page here has a live preview, options, a two-way code editor, the API and Spectrum's --mod-* overrides.",
			useComponent: "Use a component",
		},
		notFound: {
			title: "Not found",
			body: "There is no page at %{path}.",
			back: "Back to the overview",
		},
	},
	vision: {
		none: "Normal",
		protanopia: "Protanopia",
		protanomaly: "Protanomaly",
		deuteranopia: "Deuteranopia",
		deuteranomaly: "Deuteranomaly",
		tritanopia: "Tritanopia",
		tritanomaly: "Tritanomaly",
		achromatopsia: "Achromatopsia",
	},
	docPage: {
		tabs: {
			options: "Options",
			code: "Code",
			api: "API",
			mods: "Mods",
		},
		backgrounds: {
			auto: "Auto",
			default: "Page",
			light: "Light",
			dark: "Dark",
			checker: "Checkerboard",
		},
		previewRegion: "%{name} preview",
		preset: "Preset",
		custom: "Custom",
		background: "Background",
		vision: "Vision",
		linkCopied: "Link copied",
		copyLink: "Copy link",
		reset: "Reset",
		noPreview: "No preview for %{id}.",
		sections: "Documentation sections",
		code: {
			problems: {
				one: "%{count} problem — the preview keeps the last valid code",
				other: "%{count} problems — the preview keeps the last valid code",
			},
			hint: "Edit the code: the preview and options follow",
			copied: "Copied",
			copy: "Copy code",
			issue: "Line %{line}: %{message}",
		},
	},
	theme: {
		color: {
			label: "Theme",
			light: "Light",
			dark: "Dark",
			system: "System",
		},
		scale: {
			label: "Scale",
			medium: "Medium",
			large: "Large",
		},
		dir: {
			label: "Direction",
			ltr: "LTR",
			rtl: "RTL",
		},
		express: "Express",
		language: "Language",
	},
	api: {
		props: "Props",
		slots: "Slots",
		events: "Events",
		name: "Name",
		description: "Description",
		type: "Type",
		default: "Default",
		styles: "Styles: ",
		spectrumDocs: "Spectrum CSS docs",
		iconType: "workflow icon name",
	},
	docs: {
		coerce: {
			boolean: "expected yes or no",
			number: "expected a number",
			enum: "expected one of %{values}",
			text: "expected text",
		},
		groups: {
			props: "Props",
			content: "Content",
			appearance: "Appearance",
			state: "State",
			link: "Link",
			form: "Form",
			icon: "Icon",
			accessibility: "Accessibility",
			progress: "Progress",
		},
		values: {
			XXS: "Extra extra small",
			XS: "Extra small",
			S: "Small",
			M: "Medium",
			L: "Large",
			XL: "Extra large",
			XXL: "Extra extra large",
			accent: "Accent",
			primary: "Primary",
			secondary: "Secondary",
			negative: "Negative",
			fill: "Fill",
			outline: "Outline",
			none: "None",
			white: "White",
			black: "Black",
		},
	},
	components: {
		button: {
			name: "Button",
			description:
				"Buttons let people take an action or navigate. Use one accent button for the most important action in a view, and primary or secondary buttons for the rest.",
			props: {
				label: {
					description:
						'Text of the button. Written as the tag\'s content (`<Button> "Save"`) or as `label=`. With `hideLabel`, it becomes the accessible name.',
				},
				icon: {
					description: "Name of a Spectrum workflow icon (`Edit`, `Delete`, `Add` …) shown before the label.",
					placeholder: "e.g. Edit",
				},
				iconAfter: {
					description: "Show the icon after the label instead of before it.",
				},
				hideLabel: {
					description: "Icon-only button. Keep a `label` so screen readers can name it.",
				},
				variant: {
					description: "Visual weight and meaning of the action.",
				},
				treatment: {
					description: "Filled or outlined.",
				},
				size: {
					description: "Size of the button.",
				},
				staticColor: {
					description:
						"Fixed white or black colors for buttons over images or colored backgrounds, in any theme. Use with the primary or secondary variant (accent supports fill only).",
				},
				noWrap: {
					description: "Keep the label on one line and truncate it with an ellipsis.",
				},
				disabled: {
					description: "Not interactive. Clicks never reach your handlers.",
				},
				pending: {
					description:
						"Shows a progress circle in place of the content. The button stays focusable but swallows clicks.",
				},
				href: {
					description: "Renders an `<a>` styled as a button.",
					placeholder: "https://…",
				},
				target: {
					description: 'Link target. `_blank` also sets `rel="noopener noreferrer"`.',
					placeholder: "_blank",
				},
				type: {
					description: "Native button type, for buttons inside forms.",
				},
				pendingLabel: {
					description: "Word read after the label while pending (“Save pending”). Set it to translate it.",
				},
			},
			slots: {
				default: "The label. Replaces `label` when given.",
			},
			events: {
				click: "Native click on the button. Not sent while `disabled` or `pending`.",
			},
			presets: {
				default: "Default",
				savePrimaryAction: "Save (primary action)",
				cancel: "Cancel",
				delete: "Delete",
				iconOnly: "Icon only",
				saving: "Saving…",
				overAnImage: "Over an image",
				link: "Link",
			},
		},
		icon: {
			name: "Icon",
			description:
				"A Spectrum workflow icon by name, drawn in the current text color. Give it a label when it carries meaning on its own; leave the label empty when text next to it already says the same.",
			props: {
				name: {
					description:
						"Workflow icon name (`Edit`, `Delete`, `Star` …). The Icons field suggests every available name.",
					placeholder: "e.g. Edit",
				},
				size: {
					description: "Spectrum icon size.",
				},
				label: {
					description: "Accessible name. Empty: the icon is decorative and hidden from screen readers.",
					placeholder: "e.g. Favorite",
				},
				flipRtl: {
					description: "Mirror the icon in right-to-left pages (for arrows and other direction-dependent icons).",
				},
			},
			presets: {
				default: "Default",
				largeLabelled: "Large, labelled",
				directionAware: "Direction-aware",
				small: "Small",
			},
		},
		"progress-circle": {
			name: "Progress circle",
			description:
				"Shows that something is loading or how far an operation has got. Indeterminate when the duration is unknown; with a value (0–100) when it is.",
			props: {
				size: {
					description: "Size of the circle.",
				},
				staticWhite: {
					description: "White, for use over images or colored backgrounds.",
				},
				indeterminate: {
					description: "Spins without showing a value. Also the case whenever `value` is not set.",
				},
				value: {
					description: "Progress from 0 to 100. Leave it out (or set `indeterminate`) when the duration is unknown.",
				},
				label: {
					description: "Accessible name of the progress bar.",
				},
			},
			presets: {
				default: "Default",
				loadingIndeterminate: "Loading (indeterminate)",
				almostDone: "Almost done",
				overAnImage: "Over an image",
			},
		},
	},
	preview: {
		hideCode: "Hide code",
		code: "Code",
		presets: "%{name} presets",
		description:
			"Every component in imba-spectrum-next. Switch presets to see its variants, open the code to copy it, or go to a component's page for every option. The theme switcher at the top applies here too.",
	},
	codeBlock: {
		copied: "Copied",
		copy: "Copy",
	},
	mods: {
		help: "Spectrum reads these custom properties before its own tokens. Set them on the tag (as below) or on any ancestor to restyle without overriding Spectrum's selectors.",
		filter: "Filter, e.g. radius",
		property: "Custom property",
		current: "Current value",
		override: "Override",
		value: "value",
		overrideName: "Override %{name}",
		none: "No custom properties match.",
	},
	iconPicker: {
		none: "No icon matches",
		loading: "Loading icons…",
	},
	editor: {
		notBuilt: "The code editor isn't built yet: run `bun run build`",
		failed: "The editor could not load: %{error}",
		loading: "Loading editor…",
	},
	getStarted: {
		description:
			"Imba components styled by Adobe Spectrum. Each component is three Imba files: the tag, Spectrum's CSS copied into Imba (.styles.imba) and a mobx-state-tree store with all of its data (.store.imba). These steps take about 10 minutes in an existing Imba + Bun project.",
		toc: "On this page",
		terminal: "Terminal",
		sections: {
			install: "1. Install",
			compile: "2. Compile Imba from node_modules",
			theme: "3. Apply the theme",
			icons: "4. Serve the icons",
			button: "5. Add a button",
			store: "6. Drive it from a store",
			restyle: "7. Restyle",
		},
		install: {
			registry:
				"The package is on GitHub Packages as `@illogikal/imba-spectrum-next`. Point the `@illogikal` scope at GitHub's registry, with a GitHub token that can read packages (`read:packages`) in `GITHUB_TOKEN`:",
			manager: "Package manager",
			alias: "Then install it under its plain name, so every import is `imba-spectrum-next/…`:",
		},
		compile: {
			browser:
				"The package ships Imba source, not compiled JavaScript, so your build compiles the .imba files inside `node_modules/imba-spectrum-next` too. The package brings the Bun plugin that does it (`imba-spectrum-next/bun-plugin`); use it for the browser build:",
			preload:
				"Code that Bun runs directly (a server, tests) needs the plugin too, from a preload file listed in `bunfig.toml` (`preload = ['./preload.ts']`):",
		},
		theme: {
			apply:
				"Importing the package brings the Spectrum tokens. `theme.apply!` puts the color, scale and direction classes on <html> and keeps them in sync with the theme store (saved in localStorage).",
			manual: "Without `theme.apply!`, put the classes on <html> yourself:",
		},
		icons: {
			serve:
				"Icons are Spectrum workflow icons, loaded by name from `/icons/<Name>.svg`. Serve them from the package (the docs server does the same), or point the components elsewhere with `setIconBaseUrl(url)`.",
		},
		button: {
			attributes:
				"Attributes work like any Imba tag. Every component page has an editor: change the options there and copy the code.",
			next: "[Open the Button page](/components/button) · [Preview every component](/preview)",
		},
		store: {
			intro:
				"All of a component's data lives in a mobx-state-tree store. Pass your own and change it from anywhere: the button re-renders. Invalid values are ignored, so the store always holds something Spectrum can draw.",
		},
		restyle: {
			mods: "Set Spectrum's --mod-* custom properties on a component or any ancestor. Each component page lists them, with their current values, under Mods. For app-wide changes, override the tokens; the [CSS variables](/variables) page lists all of them.",
		},
	},
	variables: {
		description:
			"Every Spectrum token on this page, with its value in the current theme. Click a name to copy var(--name). Override them in global css to restyle the whole app; the component pages list each component's own --mod-* properties.",
		search: "Search names and values, e.g. “gray 800” or “button”",
		searchLabel: "Search variables",
		definedIn: "Defined in",
		all: "All",
		groups: {
			global: "Global",
			light: "Light",
			dark: "Dark",
			medium: "Medium scale",
			large: "Large scale",
		},
		kindsLabel: "Kinds",
		kinds: {
			color: "Colors",
			size: "Sizes",
			duration: "Durations",
			opacity: "Opacities",
			font: "Fonts",
			other: "Other",
		},
		onlyReferences: "Only references",
		showChain: "Show var() chain",
		count: {
			one: "%{count} of %{total} variables",
			other: "%{count} of %{total} variables",
		},
		clear: "Clear filters",
		section: "%{name} (%{count})",
		copyTitle: "Copy var(…)",
		copied: "Copied var()",
		more: "Show more (%{count} left)",
		none: "No variable matches these filters.",
	},
	colorStudio: {
		description:
			"Pick a color, explore its harmonies, pull colors from an image and collect a palette. Click any swatch to add it to the palette; click a palette color to edit it. The palette is saved in this browser.",
		addColor: "Add %{color} to the palette",
		area: "Saturation and brightness",
		areaValue: "saturation %{saturation}%, brightness %{brightness}%",
		picker: "Picker",
		pick: "Pick",
		hue: "Hue %{value}°",
		opacity: "Opacity %{value}%",
		value: "Color value",
		invalid: "Not a color",
		format: "Format",
		add: "Add to palette",
		copied: "Copied",
		copy: "Copy",
		harmoniesTitle: "Harmonies",
		harmonies: {
			analogous: "Analogous",
			monochrome: "Monochrome",
			splitComplement: "Split complement",
			triad: "Triad",
			tetrad: "Tetrad",
			complement: "Complement",
		},
		counts: {
			analogousResults: "Colors",
			analogousSlices: "Spread",
			monochromeResults: "Colors",
		},
		tokensAndImage: "Spectrum tokens and image",
		nearest: "Nearest Spectrum colors",
		nearestHelp: "Spectrum color-scale tokens closest to the current color in this theme. Click one to copy var(…).",
		copiedVar: "Copied var()",
		fromImage: "Colors from an image",
		imageAlt: "Image to take colors from",
		drop: "Drop an image here, or click to choose one",
		removeImage: "Remove image",
		paletteTitle: "Palette",
		palette: "Palette (%{count})",
		copyList: "Copy list",
		copyCss: "Copy as CSS variables",
		clear: "Clear",
		editTitle: "Edit this color",
		edit: "Edit %{color}",
		remove: "Remove %{color}",
		empty: "Empty. Click a swatch or Add to palette.",
	},
	parse: {
		unclosedString: "unclosed string",
		literalOnly: "only literal values can be edited here",
		unknown: 'Unknown value "%{name}" is ignored',
		twice: '"%{name}" is set twice; the last one wins',
		unclosedCall: "Unclosed ( after create%{tag}Store",
		unclosedValues: "Unclosed { in the store's values",
		unexpectedInValues: 'Unexpected "%{char}" in the store\'s values',
		expectedPair: '%{name}: expected "name: value"',
		noTag: "No <%{tag}> tag found",
		unclosedStyle: "Unclosed [ style block",
		unexpected: 'Unexpected "%{char}"',
		unclosedTag: "<%{tag}> is missing its closing >",
		noContent: "<%{tag}> takes no text content",
		unclosedContent: "Unclosed string after >",
		contentString: "Content after > must be a quoted string",
	},
};
