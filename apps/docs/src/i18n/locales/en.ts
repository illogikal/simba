/**
 * English, the default language and the source of every key. Another language copies this
 * file and translates the values (see ../index.ts). `%{name}` is a placeholder; plural texts
 * have `one`/`other`; `code` and [link](/path) markup in text is rendered by docs/rich.imba.
 */
export default {
	guides: {
		data: "Static data",
		getStarted: "Get started",
		preview: "Preview components",
		variables: "CSS variables",
		theme: "Theme",
		colors: "Color studio",
		formSubmit: "Form submit",
		why: "Why simba",
		showcase: "Showcase",
		layouts: "Layouts",
	},
	layouts: {
		title: "Layouts",
		description:
			"The components that arrange the others: rows and columns, grids, surfaces, a page's header and toolbar, and the frame of a whole app. They take Spectrum's spacing, answer to the room they have rather than the window, and cost about what a div does.",
		onThisPage: "On this page",
		sections: {
			rows: "Rows and columns",
			grids: "Grids",
			surfaces: "Surfaces and width",
			pages: "A page's header, toolbar and scrolling",
			frame: "An app's frame",
			values: "Spacing values",
		},
		rows: {
			body: "[Flex](/components/flex) lays its children out in a row or a column with room between them, and [Spacer](/components/spacer) takes the room that is left, pushing what follows to the end. With `list`, a Flex is a list a screen reader counts. There is no `reverse` or `order`: both show things in an order the keyboard does not follow.",
		},
		grids: {
			body: "[Grid](/components/grid) puts its children in columns: a number of them, as many as fit at a least width, or columns you size. `stackBelow` turns it into one column where the grid itself runs out of room, so a grid in a narrow card stacks while the window is still wide. Columns are always allowed to shrink, so a long line scrolls in its cell instead of widening the page.",
		},
		surfaces: {
			body: "[Box](/components/box) is a surface: one of Spectrum's background layers, with room inside and usually an edge. Card adds a heading and actions to that, and Well is the sunken frame. [Container](/components/container) keeps content to a readable width, with room either side.",
		},
		pages: {
			body: "[PageHeader](/components/page-header) is a page's title, a line on what it is for, and its actions, which move under the title when the header runs out of room. [Toolbar](/components/toolbar) makes a row of controls one Tab stop that the arrow keys move inside, and [ScrollArea](/components/scroll-area) is a box that scrolls by itself and, when named, can be scrolled from the keyboard.",
		},
		frame: {
			body: "[AppFrame](/components/app-frame) is the shell of an app: a header, a navigation beside the page, the page, and an aside and a footer if it has them, each the landmark a screen reader expects. When the frame is narrow the navigation becomes a panel behind a menu button. This site is one; the example below is contained, so it frames its box rather than the window.",
		},
		values: {
			body: "Gaps and padding take a number from Spectrum's spacing scale — `'300'` is `--spectrum-spacing-300`, so a theme that changes the token moves every layout using it — or any CSS spacing value, and the two mix in one value. Anything else, a colour or a number without a unit, is refused, with a warning in development.",
		},
		demo: {
			inbox: "Inbox",
			markRead: "Mark all read",
			compose: "Compose",
			card: "Card %{n}",
			wide: "Two parts of the room",
			narrow: "One part",
			layer1: "Layer 1, bordered",
			layer2: "Layer 2",
			elevated: "Elevated",
			files: "Files",
			filesDescription: "Everything your team has shared.",
			upload: "Upload",
			tiles: "Tiles",
			list: "List",
			find: "Find a file",
			file: "File %{n}",
			folders: "Folders",
			menu: "Menu",
			brand: "Simba Mail",
			sent: "Sent",
		},
	},
	data: {
		title: "Static data",
		description:
			"Lists that every app needs and nobody enjoys typing: countries, states, time zones, units. They ship as data you can import, and as a picker that loads one of them.",
		onThisPage: "On this page",
		sections: {
			try: "Try one",
			pickers: "One per pack",
			packs: "What ships",
			filtering: "Narrowing a list",
			staleness: "Keeping it honest",
		},
		try: {
			body: "A `DataPicker` is a combo box with a list already in it. Type to narrow; the names come out in the page's language, because they come from the browser rather than from a file in this repo.",
			label: "Country",
		},
		pickers: {
			body: "Thirteen tags, one for each pack. Each is `DataPicker` with `kind` filled in and nothing else changed, because `<BloodTypePicker>` reads better in a form than `<DataPicker kind='blood-types'>`. Every combo box prop still works on them, and `kind=` still overrides.",
		},
		packs: {
			body: "%{count} packs. A pack is data plus a note saying where it came from and when anyone last looked.",
			caption: "Every pack, its source, and the day it was last brought in line.",
			fromEngine: "from the engine",
			columns: {
				kind: "kind",
				rows: "Rows",
				source: "Source",
				checked: "Last checked",
			},
		},
		filtering: {
			body: "Few forms want all 250 countries at the top. Every pack takes the same four, and they compose: `only` then `except` then `first`.",
			props: {
				only: "Keep just these, by code.",
				except: "Drop these.",
				first: "Lift these to the top, without removing them from the list below.",
				sections: "Draw the pack's own headings, where it has them.",
				locale: "Name the rows in this language rather than the page's.",
			},
		},
		staleness: {
			body: "Data that was right once is the kind that goes wrong quietly. Every pack records the day it was last checked and how often that is worth repeating, and `bun run data:check` says which are overdue. It exits non-zero, so a CI step can fail on it.",
			drift:
				"That answers whether anyone has *looked*. Whether the data is still *right* is a test, and it runs offline: every code must still resolve against the browser's own tables, and no two codes may answer to the same name — which is what a withdrawn code looks like from the inside, because CLDR aliases retired codes to their successors rather than removing them.",
		},
		cadence: {
			never: "fixed",
			years: "yearly",
			months: "monthly",
			weeks: "weekly",
		},
	},
	app: {
		brandName: "Simba",
		pageTitle: "%{name} · simba",
		pageFailed: "This part of the site didn't load.",
		retry: "Try again",
		components: "Components",
		guides: "Guides",
		siteNav: "Site",
		// the button that opens the navigation on a narrow window
		menu: "Menu",
		filterComponents: "Filter components",
		noComponentsMatch: "No component matches “%{query}”",
		home: {
			description:
				"Imba components styled by Adobe Spectrum. Each component is three Imba files: the tag, Spectrum's CSS copied into Imba (.styles.imba) and a mobx-state-tree store with all of its data (.store.imba). Its page here has a live preview, options, a two-way code editor, the API and Spectrum's --mod-* overrides.",
			useComponent: "Use a component",
			why: "Why simba?",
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
		// the switch that shows the custom theme or simba's own look; %{name} is the theme's name
		custom: "Use “%{name}”",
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
		colorType: "CSS color",
		colorListType: "CSS colors, comma separated",
	},
	docs: {
		aboutProp: "About %{name}",
		coerce: {
			boolean: "expected yes or no",
			number: "expected a number",
			enum: "expected one of %{values}",
			text: "expected text",
		},
		groups: {
			behaviour: "Behaviour",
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
			auto: "Auto",
			elevated: "Elevated",
			"2": "Layer 2",
			"1": "Layer 1",
			base: "Base",
			evenly: "Space evenly",
			around: "Space around",
			between: "Space between",
			baseline: "Baseline",
			stretch: "Stretch",
			column: "Column",
			row: "Row",
			clear: "Clear",
			heading: "Heading",
			body: "Body",
			detail: "Detail",
			code: "Code",
			overflow: "Overflow",
			workflow: "Workflow",
			ui: "UI",
			confirmation: "Confirmation",
			information: "Information",
			destructive: "Destructive",
			side: "Side",
			detached: "Detached",
			thumbnail: "Thumbnail",
			help: "Help",
			heavy: "Heavy",
			letterSpacing: "Letter spacing",
			wordSpacing: "Word spacing",
			transform: "Capitalisation",
			decoration: "Decoration",
			align: "Alignment",
			verticalAlign: "Vertical align",
			position: "Superscript",
			caps: "Small caps",
			numeric: "Figures",
			features: "Font features",
			more: "More",
			all: "All five parts",
			weight: "Weight",
			size: "Size",
			family: "Family",
			style: "Style",
			lineHeight: "Line height",
			corners: "Corners",
			circular: "Circular",
			color: "Color",
			hue: "Hue",
			opacity: "Opacity",
			photo: "One picture",
			photos: "Pictures",
			papers: "Documents",
			mixed: "Pictures and files",
			asc: "Smallest first",
			desc: "Largest first",
			rectangle: "Rectangle",
			password: "Password",
			time: "Time",
			noSearchResults: "No results",
			timeout: "Timed out",
			unauthorized: "Not allowed",
			unavailable: "Unavailable",
			search: "Search",
			text: "Text",
			date: "Date",
			number: "Number",
			email: "Email",
			tel: "Phone",
			url: "Web address",
			"top-start": "Top left",
			"top-end": "Top right",
			"bottom-start": "Bottom left",
			"bottom-end": "Bottom right",
			page: "Page buttons",
			and: "All of them",
			or: "Any of them",
			menu: "Things to do",
			listbox: "Choices",
			single: "Single",
			multiple: "Multiple",
			explicit: "Type the page",
			button: "Previous and next",
			standalone: "On its own",
			marker: "Marker stripe",
			full: "The whole line",
			underline: "Underline",
			upload: "Upload",
			notFound: "Nothing found",
			error: "Error",
			polite: "Wait for a gap",
			assertive: "Interrupt",
			staticBlack: "Static black",
			inline: "In the line",
			screen: "Over the page",
			invalid: "Invalid",
			valid: "Valid",
			contains: "Anywhere",
			starts: "At the start",
			decimal: "Plain number",
			currency: "Money",
			percent: "Percentage",
			browser: "Browser window",
			phone: "Phone",
			both: "Both",
			square: "Square",
			"hue-lightness": "Rainbow: hue and lightness",
			"hue-saturation": "Rainbow: hue and strength",
			hsv: "HSV",
			oklch: "OKLCH",
			okhsv: "OKHSV",
			hex: "Hex",
			rgb: "rgb()",
			hsl: "hsl()",
			x: "How much color",
			y: "How light",
			saturation: "How much color",
			value: "How light",
			alpha: "How opaque",
			center: "Centre",
			"space-between": "Spread out",
			vertical: "Vertical",
			horizontal: "Horizontal",
			overBackground: "Over background",
			staticWhite: "Static white",
			pointerdown: "On press",
			click: "On release",
			start: "Start edge",
			end: "End edge",
			compact: "Compact",
			regular: "Regular",
			spacious: "Spacious",
			checkbox: "Corner mark",
			ordered: "Numbered",
			highlight: "Highlight only",
			image: "Image",
			file: "File",
			folder: "Folder",
			chevron: "Chevron",
			slash: "Slash",
			dot: "Dot",
			toolbar: "Toolbar",
			group: "Group",
			left: "Left",
			right: "Right",
			informative: "Informative",
			neutral: "Neutral",
			colored: "By state",
			positive: "Positive",
			notice: "Notice",
			negative: "Negative",
			gray: "Gray",
			red: "Red",
			orange: "Orange",
			yellow: "Yellow",
			chartreuse: "Chartreuse",
			celery: "Celery",
			green: "Green",
			seafoam: "Seafoam",
			cyan: "Cyan",
			indigo: "Indigo",
			purple: "Purple",
			fuchsia: "Fuchsia",
			magenta: "Magenta",
			blue: "Blue",
			none: "None",
			"block-start": "Top",
			"block-end": "Bottom",
			"inline-start": "Start",
			"inline-end": "End",
			online: "Online",
			idle: "Idle",
			busy: "Busy",
			offline: "Offline",
			XXXS: "Extra extra extra small",
			XXXL: "Extra extra extra large",
			standard: "Standard",
			quiet: "Quiet",
			white: "Static white",
			black: "Static black",
			default: "Default",
			current: "Text color",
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
			success: "Success",
			danger: "Danger",
			warning: "Warning",
			info: "Info",
			light: "Light",
			dark: "Dark",
			fill: "Fill",
			outline: "Outline",
			top: "Top",
			bottom: "Bottom",
			fullscreen: "Full screen",
			fullscreenTakeover: "Edge to edge",
			verticalRight: "Right side",
			step: "One at a time",
			continuous: "Never stops",
		},
	},
	components: {
		"app-frame": {
			name: "App frame",
			description:
				"The shell of an app: a header, a navigation down the side, the page, and an aside and footer if it has them, each the landmark a screen reader expects. When the frame, not the window, is narrow, the navigation becomes a panel opened from a menu button.",
			props: {
				stickyHeader: {
					description: "The header stays at the top while the page scrolls, and the navigation beside it.",
				},
				navWidth: { description: "How wide the navigation is beside the page: any CSS length, or pixels." },
				asideWidth: { description: "How wide the aside is, when there is one." },
				narrowAt: {
					description:
						"Below this width – the frame's own – the navigation becomes a panel opened by a menu button. Empty: never.",
				},
				navOpen: { description: "The panel is open (narrow only)." },
				contained: {
					description:
						"Fills what holds it rather than the window, for an app shown inside a page; the panel slides over the frame alone.",
				},
				navLabel: { description: "What the navigation is called, read out as its landmark's name." },
				menuLabel: { description: "What the menu button that opens it is called." },
			},
			presets: {
				default: "Wide",
				narrow: "Narrow",
				narrowOpen: "Narrow, menu open",
			},
			slots: {
				header: "What goes across the top: the brand, the controls for the whole app.",
				nav: "The navigation down the side, usually a SideNav.",
				default: "The page.",
				aside: "Something beside the page: details, help, activity.",
				footer: "What goes along the bottom.",
			},
			demo: {
				aside: "Details of the open message",
				brand: "Simba Mail",
				sections: "Folders",
				inbox: "Inbox",
				sent: "Sent",
				drafts: "Drafts",
				page: "The page goes here.",
				footer: "A footer",
			},
		},
		"scroll-area": {
			name: "Scroll area",
			description:
				"A box that scrolls by itself and keeps the scroll to itself. Named, it is a region with its own Tab stop, so the keyboard can scroll it too.",
			props: {
				direction: { description: "Which way it scrolls." },
				maxHeight: { description: "The most it grows before it scrolls: any CSS length, or pixels." },
				label: { description: "What it holds, read out as the name of a region; a named one takes a Tab stop." },
				contain: { description: "A flick that reaches the end doesn't carry on into the page behind." },
			},
			presets: {
				default: "Down",
				horizontal: "Across",
			},
			slots: {
				default: "What scrolls.",
			},
			demo: {
				row: "Row %{n}",
			},
		},
		toolbar: {
			name: "Toolbar",
			description:
				"A row of controls the keyboard treats as one stop: Tab comes in on the control last used, the arrow keys move between them, and Tab leaves. Text fields keep their arrow keys.",
			props: {
				size: {
					description:
						"One size for the controls in it: each control that wasn't given a size of its own takes this. Auto leaves them as they are.",
				},
				overflow: {
					description:
						"Buttons that don't fit go into a More menu at the end instead of onto another line. Only buttons move; a picker or a search stays.",
				},
				moreLabel: { description: "What the More menu’s button is called." },
				label: {
					description:
						"What the controls are for, read out as the toolbar's name; needed when a page has more than one.",
				},
				wrap: { description: "Controls that don't fit go onto another line, rather than being cut off." },
				gap: { description: "The room between controls: a Spectrum spacing number or any CSS spacing value." },
				plainTabbing: { description: "Turns the arrow keys off and leaves every control its own Tab stop." },
			},
			presets: {
				small: "Small controls",
				overflow: "More menu",
				default: "Arrow keys",
				plainTabbing: "Every control a Tab stop",
			},
			slots: {
				default: "The controls, in order.",
			},
			demo: {
				bold: "Bold",
				italic: "Italic",
				underline: "Underline",
				style: "Style",
				body: "Body",
				heading: "Heading",
				find: "Find",
			},
		},
		container: {
			name: "Container",
			description:
				"Keeps content to a readable width, with room either side. S is a column of reading, M a page of forms, L a page with tables; or a width of its own.",
			props: {
				size: { description: "How wide the content may get." },
				maxWidth: { description: "A width of its own instead of the size's: any CSS length, or pixels." },
				padding: { description: "Room either side, which is all a narrow window gets." },
				centered: { description: "In the middle of the room rather than at its start." },
			},
			presets: {
				default: "Wide page",
				reading: "Reading column",
				own: "A width of its own",
			},
			slots: {
				default: "The page content.",
			},
			demo: {
				content: "Content",
			},
		},
		"page-header": {
			name: "Page header",
			description:
				"A page's title, a line on what it is for, and its actions in the same row. The actions move under the title when the header, not the window, runs out of room.",
			props: {
				heading: { description: "The page's title." },
				description: { description: "A sentence or two under the title." },
				level: { description: "Which heading it is in the page's outline; a page's own title is its h1." },
				size: { description: "How big the title is drawn, in Spectrum's heading scale." },
				divider: { description: "A line under the whole header, between it and the page." },
			},
			presets: {
				default: "With an action",
				divider: "With a divider",
				small: "Section-sized",
			},
			slots: {
				actions: "Buttons for what can be done on the page, at the end of the title's row.",
				default: "Anything under the whole header: breadcrumbs, tabs.",
			},
			demo: {
				action: "Compose",
			},
		},
		"visually-hidden": {
			name: "Visually hidden",
			description:
				"Words a screen reader reads and the page doesn't show: a column's name over its tick boxes, what an icon does. With focusable it shows once Tab reaches it, as a skip link should.",
			props: {
				focusable: { description: 'Shown while something inside it has keyboard focus: a "Skip to content" link.' },
			},
			slots: { default: "The words, or the link, to hide." },
			presets: {
				default: "Hidden words",
				skipLink: "Skip link",
			},
			demo: {
				note: "Nothing shows here, but a screen reader reads “Three new messages”.",
				hidden: "Three new messages",
				tab: "Press Tab: the link below appears while it has focus.",
				skip: "Skip to content",
			},
		},
		box: {
			name: "Box",
			description:
				"A surface to put things on: one of Spectrum's background layers, with room inside and, usually, an edge. Card adds a heading and actions; Well is the sunken frame.",
			props: {
				layer: {
					description:
						"Which of Spectrum's backgrounds paints it: the page (base), a panel on it (1), something on that (2), or none.",
				},
				padding: { description: "Room inside the edge: a Spectrum spacing number or any CSS spacing value." },
				bordered: { description: "A line round the edge, in the gray Spectrum draws a card's." },
				radius: { description: "How round the corners are." },
				label: { description: "What the box holds, read out as the name of a region a screen reader can jump to." },
			},
			slots: { default: "What the box holds." },
			presets: {
				default: "Panel",
				layer2: "On a panel",
				elevated: "Elevated",
				region: "Named region",
			},
			demo: {
				text: "Anything at all can sit on a box.",
			},
		},
		spacer: {
			name: "Spacer",
			description:
				"Room in a Flex: all that is left, which pushes what follows to the far end, or a set amount. A screen reader passes over it.",
			props: {
				size: {
					description: "Empty: all the room left. Set: exactly this much, a Spectrum spacing number or a CSS value.",
				},
			},
			presets: {
				default: "All the room left",
				fixed: "A set amount",
			},
		},
		grid: {
			name: "Grid",
			description:
				"Lays its children out in columns: a number of them, as many as fit, or ones you size. It can stack into one column when it, not the window, runs out of room.",
			props: {
				columns: {
					description:
						"How many columns ('3'), 'auto' for as many as fit at minItemWidth, or the columns themselves ('2fr 1fr').",
				},
				minItemWidth: { description: "The least width of a column when columns is 'auto': any CSS length, or pixels." },
				gap: { description: "The room between cells, as Flex takes it." },
				rowGap: { description: "The room between rows, when it differs from gap." },
				align: { description: "How the cells line up in their rows." },
				stackBelow: {
					description:
						"Below this width – the grid's own, not the window's – the columns become one. Any CSS length, or pixels.",
				},
				list: { description: "The children are the items of a list, which a screen reader counts." },
				label: { description: "What the grid or list is called, read out as its name." },
			},
			slots: { default: "The children to lay out in columns." },
			presets: {
				default: "As many as fit",
				three: "Three columns",
				split: "Split that stacks",
				sidebar: "Fixed and flexible",
			},
		},
		flex: {
			name: "Flex",
			description:
				"Lays its children out in a row or a column, with room between them. It keeps no store of its own, so it costs about what a div does.",
			props: {
				direction: { description: "Whether the children run in a row or a column." },
				gap: {
					description:
						"The room between children: a Spectrum spacing number ('300') or any CSS spacing value ('1rem', 'clamp(…)').",
				},
				align: { description: "How the children line up across the direction." },
				justify: { description: "How the children share the room along the direction." },
				wrap: { description: "Children that don't fit go onto another line." },
				inline: {
					description: "Sits in a line of text, as wide as its children, rather than taking a line of its own.",
				},
				padding: { description: "Room inside the edge, as gap takes it; up to four values, as CSS padding." },
				list: { description: "The children are the items of a list, which a screen reader counts." },
				label: { description: "What the group or list is called, read out as its name." },
			},
			slots: { default: "The children to lay out." },
			presets: {
				default: "Default",
				column: "Column",
				toolbar: "Ends apart",
				wrapping: "Wrapping",
				css: "CSS values",
			},
		},
		"time-field": {
			name: "Time field",
			description:
				"A time of day, typed or picked. It takes a time the ways people write one — 14:30, 2pm, 9h30 — shows it back the reader's own way, and sends HH:MM on a 24-hour clock.",
			props: {
				value: { description: "The time a form sends: HH:MM on a 24-hour clock, or empty." },
				text: { description: "What is in the field while it is being typed. Written by the component." },
				label: { description: "The words above the field." },
				placeholder: { description: "Shown while the field is empty." },
				locale: { description: "The language the time is written in. Empty is the reader's own." },
				min: {
					description: "The earliest time there is, as HH:MM. The list starts there and an earlier time is invalid.",
				},
				max: { description: "The latest time there is, as HH:MM. Before min, the range runs past midnight." },
				step: { description: "Minutes between the times in the list, and how far the arrow keys move the time." },
				size: { description: "Size of the field and its controls." },
				quiet: { description: "Drops the field's border until it is used." },
				sideLabel: { description: "The label beside the field rather than above it." },
				fullWidth: { description: "The field fills what contains it." },
				clearable: { description: "A cross at the end of the field that empties it." },
				validation: {
					description:
						"Valid, invalid, or neither. Writing that is not a time, or a time outside min and max, is invalid whatever this says.",
				},
				helpText: { description: "A line under the field." },
				errorText: { description: "Replaces the help text while the field is invalid." },
				required: { description: "The form will not send without it." },
				readOnly: { description: "Shown and read out, but not to be changed." },
				disabled: { description: "The field cannot be used." },
				name: { description: "The name a form sends the time under, as HH:MM." },
				open: { description: "Whether the list is up." },
			},
			presets: {
				default: "Default",
				officeHours: "Office hours, every 15 minutes",
				german: "In German",
				open: "Open",
				sideLabel: "Label beside it",
				invalid: "Invalid",
				disabled: "Disabled",
			},
			events: {
				change:
					"A time was settled on: picked, stepped to, or typed and left. The detail carries the value and the text.",
				input: "The time is being typed.",
				open: "The list went up or came down.",
			},
		},
		"tree-view": {
			name: "Tree view",
			description:
				"Folders and the things in them, one row each, opening and shutting in place: a file browser's sidebar, a layers panel, a table of contents. One tab stop; the arrow keys walk the rows, Right and Left open and shut.",
			props: {
				items: {
					description:
						"The rows, each with a label and perhaps a value, an icon, a thumbnail, disabled, and children. A top row marked heading is a section title.",
				},
				size: { description: "Size of the rows." },
				variant: { description: "Rows edge to edge, as separate tiles, or with a thumbnail before the label." },
				quiet: { description: "No background on the rows until they are hovered or selected." },
				selection: { description: "None, one row at a time, or several." },
				selected: { description: "The keys of the selected rows." },
				expanded: { description: "The keys of the open folders." },
				label: { description: "What the tree is called for screen readers." },
			},
			presets: {
				default: "Default",
				quiet: "Quiet",
				detached: "Detached",
				thumbnail: "Thumbnails",
				multiple: "Several selected",
				small: "Small",
				large: "Large",
			},
			events: {
				select: "A row was selected; the detail has its key and the keys now selected.",
				toggle: "A folder opened or shut; the detail has its key and open.",
			},
			demo: {
				projects: "Projects",
				archive: "Archive",
				music: "Music",
			},
		},
		form: {
			name: "Form",
			description:
				"Fields laid out with their labels, above them or in a column of their own, and the buttons that send it. Each field goes in a FormItem with its label. It is a real form: Enter sends it, the browser checks required fields, and submit has the values.",
			props: {
				labelPosition: { description: "Labels above their fields, or in a column of their own beside them." },
				labelAlignment: { description: "How labels beside their fields line up in their column." },
				disabled: { description: "Turns off every field in it at once." },
				name: { description: "The form's name, for the page's scripts." },
				action: {
					description:
						"Where the browser sends it. Empty keeps it in the page: submit has the values and the page sends them.",
				},
				method: { description: "How the browser sends it, when it has an action." },
				noValidate: { description: "Skips the browser's own checks, for a page that does its own." },
				label: { description: "What the form is called for screen readers, which makes it a landmark." },
			},
			presets: {
				default: "Labels above",
				side: "Labels beside",
				sideEnd: "Labels beside, at the end",
				disabled: "Disabled",
			},
			events: {
				submit: "It was sent; the detail has values, one per field name, and the form element.",
				reset: "Every field went back to how it started.",
			},
			slots: {
				default: "The FormItems, each a label and its field.",
			},
			demo: {
				name: "Name",
				email: "Email",
				updates: "Send me updates",
				reset: "Clear",
				send: "Send",
			},
		},
		tray: {
			name: "Tray",
			description:
				"A panel that slides up from the bottom of the window over a dimmed page, for what a popover or a dialog would hold on a large screen: a menu, a picker, a short form. As wide as the window in portrait, 375px in landscape.",
			props: {
				label: {
					description: "What the tray is called for screen readers. Its content names it better with a heading.",
				},
				dismissable: { description: "A press on the dimmed page closes it." },
				dismissOnEscape: { description: "Escape closes it." },
				open: { description: "Whether it is showing." },
			},
			presets: {
				default: "Default",
				mustAnswer: "Must be answered",
			},
			events: {
				close: "It closed, by Escape, a press on the page or the page setting open.",
			},
			slots: {
				default: "What the tray holds.",
			},
			demo: {
				open: "Open the tray",
				heading: "Sort by",
				name: "Name",
				date: "Date modified",
				size: "Size",
			},
		},
		"alert-dialog": {
			name: "Alert dialog",
			description:
				"A question or a warning the page waits on, such as “Delete 3 files?”, with a few words about it and up to three buttons. Escape cancels it; a press on the dimmed page does nothing. From code, confirm() asks and waits for the answer.",
			props: {
				variant: {
					description:
						"Spectrum's kind: confirmation (an accent button), information, warning and error (an outline button; warning and error with a mark), or destructive (a red button, and focus starts on Cancel).",
				},
				heading: { description: "The question, which names the dialog for screen readers." },
				content: {
					description: "The words under the heading, which describe it for screen readers. Children replace them.",
				},
				primaryLabel: { description: "The answer the dialog asks for: last, and the most prominent." },
				secondaryLabel: { description: "A second answer, before the primary one. Empty is none." },
				cancelLabel: { description: "The way out without answering, first. Empty is none." },
				dismissOnEscape: { description: "Escape cancels it. Off for one that must be answered with a button." },
				open: { description: "Whether it is showing. Each button shuts it." },
			},
			presets: {
				default: "Confirmation",
				information: "Information",
				warning: "Warning",
				error: "Error",
				destructive: "Destructive",
			},
			events: {
				primary: "The primary button was pressed.",
				secondary: "The secondary button was pressed.",
				cancel: "The cancel button or Escape was pressed.",
				close: "It shut; the detail's answer is primary, secondary or cancel.",
			},
			slots: {
				default: "The words under the heading, in place of content.",
			},
			demo: {
				open: "Open the dialog",
				ask: "Ask with confirm()",
				answer: "The answer:",
			},
		},
		"alert-banner": {
			name: "Alert banner",
			description:
				"A bar across the top of a page or a panel with something about the whole app, such as a lost connection or an ending session, and perhaps one thing to do about it. A message about one part of a page is an In-line alert, and one that comes and goes a Toast.",
			props: {
				variant: {
					description:
						"Neutral, info, positive, warning or negative. Positive and warning are simba's, on Spectrum's own positive and notice colors; warning is dark text on orange.",
				},
				text: { description: "The message. Children replace it." },
				actionLabel: { description: "The one thing to do about it, as an outline button at the end. Empty is none." },
				dismissable: {
					description: "A close button after a divider. Off for a banner that must stay until its cause is gone.",
				},
				closeLabel: { description: "What the close button is called for screen readers." },
				open: { description: "Whether it is showing. The close button shuts it." },
			},
			presets: {
				default: "Default",
				info: "Info",
				positive: "Positive",
				warning: "Warning",
				negative: "Negative",
				fixed: "Not dismissable",
			},
			events: {
				action: "Its button was pressed.",
				close: "Its close button was pressed, and it shut.",
			},
			slots: {
				default: "The message, in place of text.",
			},
		},
		"contextual-help": {
			name: "Contextual help",
			description:
				"A small quiet button beside a field or a heading that opens a few words about it, and perhaps a link to the rest. For a sentence or two: a form, or anything to fill in, wants a Popover of its own.",
			props: {
				icon: {
					description: "Info, for something worth knowing about the thing beside it, or help, for how to use it.",
				},
				heading: { description: "The title at the top of the card, which also names it for screen readers." },
				body: { description: "The words under the heading. Children replace them, for more than a sentence or two." },
				linkLabel: { description: "The words of a link at the end, to where the whole story is." },
				linkHref: { description: "Where that link goes. The link shows only with both." },
				placement: { description: "Which side of the button the card opens on." },
				alignment: { description: "Where the card lines up along that side." },
				label: {
					description: "What the button is called for screen readers. Empty is “Information” or “Help”, by the icon.",
				},
				open: { description: "Whether the card is showing. Escape or a press outside shuts it." },
			},
			presets: {
				default: "Default",
				open: "Open",
				withLink: "With a link",
				above: "Above",
			},
			events: {
				open: "The card opened or shut; the detail is true when it opened.",
			},
			slots: {
				default: "The words under the heading, in place of body.",
			},
			demo: {
				label: "Permissions",
			},
		},
		toast: {
			name: "Toast",
			description:
				"A short message that comes up over the page after something happened, such as “Saved” or “Upload failed”, and goes by itself. Put one ToastRegion in the page and call toast(); the clock stops while it is pointed at or focused. What the action does can be a function: onAction on the tag, or in toast(). It fades and slides in and out like a Popover.",
			props: {
				variant: { description: "Neutral, info, positive or negative." },
				message: { description: "The message. Children replace it." },
				actionLabel: {
					description: "One thing to do about it, as an outline button. A toast with one doesn't time out.",
				},
				dismissable: { description: "Its close button." },
				timeout: {
					description:
						"How long it stays, in milliseconds, no less than 5000. 0 keeps it until it is closed. The playground starts at 0 so it stays put.",
				},
				closeLabel: { description: "What the close button is called for screen readers." },
				open: { description: "Whether it is showing. It shuts when its time is up or it is closed." },
				id: { description: "Which toast in a queue this is. The same id twice replaces the first." },
			},
			presets: {
				default: "Default",
				info: "Info",
				positive: "Positive",
				negative: "Negative",
				long: "Long message",
				notDismissable: "Not dismissable",
			},
			events: {
				action: "Its button was pressed; the toast then shuts.",
				close: "It shut; the detail's reason is timeout, button or action.",
			},
			slots: {
				default: "The message, in place of message.",
			},
			demo: {
				show: "Show as a toast",
				region: "Notifications",
				calls: "What the functions were called with",
				none: "Press Undo, close a toast, or let one run out.",
			},
		},
		tooltip: {
			name: "Tooltip",
			description:
				"A short label that comes up beside a control while the pointer rests on it or it has keyboard focus. It names or explains the control: anything to read at length, or to press, belongs in a Popover.",
			props: {
				color: {
					description:
						"A background of its own, any CSS color, in place of the variant's (its mark stays). The words go black or white, whichever reads on it.",
				},
				label: { description: "The words it shows. Keep them short: a name or a line." },
				variant: {
					description:
						"Every color a Badge has: neutral and accent; info, positive, notice and negative with a mark before the words; the fourteen named colors, gray to magenta; or clear, the words alone on what is behind them.",
				},
				placement: {
					description: "Which side of the control it opens on. Start and end follow the reading direction.",
				},
				alignment: { description: "Where it lines up along that side." },
				tip: { description: "The small triangle pointing at the control." },
				delay: {
					description: "How long the pointer rests before it opens, in milliseconds. Keyboard focus opens it at once.",
				},
				disabled: { description: "Never opens." },
				open: { description: "Whether it is showing. Set it to keep a tooltip up for a tour or a screenshot." },
			},
			presets: {
				notice: "Notice",
				purple: "Purple",
				yellow: "Yellow",
				accent: "Accent",
				clear: "Clear",
				custom: "Custom color",
				default: "Default",
				open: "Open",
				below: "Below",
				beside: "Beside",
				info: "Info",
				positive: "Positive",
				negative: "Negative",
			},
			slots: {
				default: "The control it is for: its first child, which it describes with aria-describedby.",
			},
			demo: {
				button: "Copy the link",
			},
		},
		code: {
			name: "Code",
			description: "A name, a value or a line of code, in Spectrum's code face.",
			props: {
				color: {
					description:
						"A color of its own for the words, any CSS color, through Spectrum's --mod-code-font-color hook.",
				},
				inline: { description: "In the line of the text round it rather than a block of its own." },
				noMargin: { description: "None of the space Spectrum puts above and below it in a Typography block." },
				pre: { description: "A block of code that keeps its line breaks and spaces, in a <pre>." },
				text: { description: "The words, when the tag has no children of its own." },
				size: { description: "Size on Spectrum's code scale, XS to XL." },
				strong: { description: "Stronger, as Spectrum's strong variant." },
				emphasized: {
					description: "Emphasized: italic in Latin scripts, a heavier weight in Chinese, Japanese and Korean.",
				},
			},
			presets: {
				block: "Block of code",
				default: "Default",
				large: "Large",
				strong: "Strong",
			},
			slots: {
				default: "The code.",
			},
		},
		detail: {
			name: "Detail",
			description: "Spectrum's small capitals: the label over a group, or when something happened.",
			props: {
				color: {
					description:
						"A color of its own for the words, any CSS color, through Spectrum's --mod-detail-font-color hook.",
				},
				inline: { description: "In the line of the text round it rather than a block of its own." },
				noMargin: { description: "None of the space Spectrum puts above and below it in a Typography block." },
				text: { description: "The words, when the tag has no children of its own." },
				size: { description: "Size on Spectrum's detail scale, S to XL." },
				light: { description: "Spectrum's lighter weight for a detail." },
				serif: { description: "Set in Spectrum's serif rather than its sans." },
				strong: { description: "Stronger, as Spectrum's strong variant." },
				emphasized: {
					description: "Emphasized: italic in Latin scripts, a heavier weight in Chinese, Japanese and Korean.",
				},
			},
			presets: {
				default: "Default",
				large: "Large",
				light: "Light",
				serif: "Serif",
			},
			slots: {
				default: "The words of the detail.",
			},
		},
		body: {
			name: "Body",
			description: "Running text in Spectrum's type scale: a paragraph, a description, a message.",
			props: {
				color: {
					description:
						"A color of its own for the words, any CSS color, through Spectrum's --mod-body-font-color hook.",
				},
				inline: { description: "In the line of the text round it rather than a block of its own." },
				noMargin: { description: "None of the space Spectrum puts above and below it in a Typography block." },
				text: { description: "The words, when the tag has no children of its own." },
				size: { description: "Size on Spectrum's body scale, XS to XXXL." },
				serif: { description: "Set in Spectrum's serif rather than its sans." },
				strong: { description: "Stronger, as Spectrum's strong variant." },
				emphasized: {
					description: "Emphasized: italic in Latin scripts, a heavier weight in Chinese, Japanese and Korean.",
				},
			},
			presets: {
				default: "Default",
				large: "Large",
				serif: "Serif",
				strong: "Strong",
				emphasized: "Emphasized",
			},
			slots: {
				default: "The words of the paragraph.",
			},
		},
		heading: {
			name: "Heading",
			description:
				"The title of a page or a section, in Spectrum's type scale. The outline level follows the size unless it is given.",
			props: {
				color: {
					description:
						"A color of its own for the words, any CSS color, through Spectrum's --mod-heading-font-color hook.",
				},
				inline: { description: "In the line of the text round it rather than a block of its own." },
				noMargin: { description: "None of the space Spectrum puts above and below it in a Typography block." },
				text: { description: "The words, when the tag has no children of its own." },
				size: { description: "Size on Spectrum's heading scale, XXS to XXXL." },
				weight: { description: "Spectrum's heavy or light weight; default is its own." },
				serif: { description: "Set in Spectrum's serif rather than its sans." },
				strong: { description: "Stronger, as Spectrum's strong variant." },
				emphasized: {
					description: "Emphasized: italic in Latin scripts, a heavier weight in Chinese, Japanese and Korean.",
				},
				level: {
					description:
						"Which heading it is in the page's outline, 1 to 6. 0 works it out from the size: XL and up is 1, L is 2, M is 3 and so on.",
				},
			},
			presets: {
				default: "Default",
				large: "Large",
				heavy: "Heavy",
				light: "Light",
				serif: "Serif",
				emphasized: "Emphasized",
			},
			slots: {
				default: "The words of the heading.",
			},
		},
		"opacity-checkerboard": {
			name: "Opacity checkerboard",
			description: "Spectrum's grey squares behind whatever is transparent, so transparent can be told from white.",
			props: {
				position: {
					description:
						"Where the squares start, as a CSS background position. Two checkerboards side by side line up when they share it. Empty is left top.",
				},
				size: { description: "The side of one square, as a CSS length. Empty is Spectrum's own." },
			},
			presets: {
				default: "Default",
				small: "Small squares",
				shifted: "Shifted",
			},
			slots: {
				default: "What lies over the pattern.",
			},
			demo: {
				leaf: "A cut-out leaf",
			},
		},
		underlay: {
			name: "Underlay",
			description:
				"The dimmed layer behind an overlay a page builds itself. Modal, Dialog and Drawer use the browser's own backdrop instead.",
			props: {
				open: { description: "Whether it is showing. It fades in and out, and takes presses only while open." },
				contained: { description: "Dims its positioned parent rather than the whole window." },
			},
			presets: {
				default: "Open",
				shut: "Shut",
			},
			events: {
				press: "It was pressed, which is how a page closes the overlay over it.",
			},
			demo: {
				text: "The panel under the underlay. Press the dimmed area to shut it.",
			},
		},
		typography: {
			name: "Typography",
			description:
				"A block of headings, paragraphs, details and code with Spectrum's spacing between them. The controls here set all four tags at once; each takes what it has, and the code shows each one.",
			props: {
				lang: {
					description:
						"The language of the text in it. Spectrum sets Chinese, Japanese and Korean in its CJK faces and sizes, and Arabic and Hebrew in theirs. Empty leaves it to the page. The field suggests the languages these docs are in; any code can be typed.",
				},
				parts: {
					description:
						"Which of the four to show: each of Detail, Heading, Body and Code is on or off, all four to start with.",
				},
				text: { description: "The words every tag shows. Empty, each shows its own." },
				size: { description: "The size for all four. A tag without that size takes its nearest." },
				color: { description: "A color for the words of all four, through each tag's font-color hook." },
				serif: { description: "Spectrum's serif, on all but Code." },
				emphasized: { description: "Emphasized: italic in Latin scripts." },
				strong: { description: "Strong: a heavier weight." },
				light: { description: "A Heading's light weight and a Detail's light. Body and Code have none." },
				inline: { description: "Each in the line of the text round it." },
				pre: { description: "Code as a block that keeps its line breaks." },
				noMargin: { description: "None of the block's spacing between them." },
			},
			presets: {
				default: "Default",
				large: "Extra large",
				serif: "Serif",
				colored: "Accent color, strong",
				inline: "Inline, no margins",
				japanese: "Japanese",
			},
			slots: {
				default: "Headings, Bodies, Details and Codes.",
			},
			demo: {
				detail: "Account",
				heading: "Billing and invoices",
				body: "Your plan renews on the first of each month. You can change it, or stop it, at any time.",
				code: "plan.renew()  # on the first of each month",
			},
		},
		well: {
			name: "Well",
			description:
				"A quiet frame that sets something apart from the page round it: a code sample, a preview, a player.",
			props: {
				padding: {
					description: "How much room the frame keeps round its content. None is for content that brings its own.",
				},
				label: {
					description: "What the framed content is, read out as a named region. Empty leaves the frame as decoration.",
				},
			},
			presets: {
				default: "Default",
				noPadding: "No padding",
				region: "A named region",
			},
			slots: {
				default: "What the well frames.",
			},
			demo: {
				text: "Anything at all can go in a well: a code sample, a preview, a player.",
			},
		},
		thumbnail: {
			name: "Thumbnail",
			description:
				"A small square preview of an image, a layer or a color. A picture with transparency shows a checkerboard through it, so transparent can be told from white.",
			props: {
				src: { description: "Address of the picture." },
				alt: {
					description:
						"What the picture shows, for a reader who can't see it. Empty marks it as decoration, which is right when a label beside it already says the same.",
				},
				size: { description: "Spectrum's thumbnail size, 50 to 1000. Any number is drawn at the nearest one." },
				cover: { description: "The picture fills the square and is cropped, rather than fitting inside it." },
				layer: { description: "Drawn as a layer in a layers panel, with a frame and a selected state." },
				background: { description: "A color behind the picture, in place of the checkerboard." },
				selected: { description: "Marked as the chosen one, for a layer." },
				disabled: { description: "Dimmed: shown, but not available." },
			},
			presets: {
				selected: "Selected",
				default: "Default",
				transparent: "With transparency",
				cover: "Cropped to fill",
				background: "On a color",
				layer: "A selected layer",
				large: "Large",
				disabled: "Disabled",
			},
		},
		"spacing-field": {
			name: "Spacing field",
			description:
				"A length that can hold a variable. A stepper can only hold a number, and most of the lengths in a themed page are not numbers but names — so this is a text field with the spacing scale behind it, and what is typed is what is kept.",
			props: {
				clearable: { description: "Draws the cross that empties the field." },
				value: {
					description:
						"The length, exactly as typed or picked: `12px`, `0`, `auto`, `var(--spectrum-spacing-200)`. Never rewritten into what it comes out as.",
				},
				label: { description: "The words above the field." },
				placeholder: { description: "Shown while the field is empty." },
				scale: {
					description:
						"The tokens the list offers, one per line or separated by commas. Empty means Spectrum's own spacing scale.",
				},
				variables: {
					description:
						"Also offer the variables the page itself declares, narrowed to the ones that come out as a length.",
				},
				size: { description: "Size of the field and its controls." },
				quiet: { description: "Drops the field's border until it is used." },
				sideLabel: { description: "The label beside the field rather than above it." },
				fullWidth: { description: "The field fills what contains it." },
				validation: { description: "Valid, invalid, or neither." },
				helpText: { description: "A line under the field." },
				errorText: { description: "Replaces the help text while the field is invalid." },
				required: { description: "The form will not send without it." },
				readOnly: { description: "Shown and read out, but not to be changed." },
				disabled: { description: "The field cannot be used." },
				name: { description: "The name a form would send the value under." },
				resolved: { description: "What the variable in the field comes out as here. Written by the component." },
				chain: { description: "The names a variable passes through to get to its value. Written by the component." },
				open: { description: "Whether the list is up." },
			},
			presets: {
				default: "Default",
				aPlainLength: "A plain length",
				pageVariables: "The page's own variables",
				sideLabel: "Label beside it",
				invalid: "Invalid",
				disabled: "Disabled",
			},
			events: {
				change: "The length changed.",
				input: "The length is being typed.",
				open: "The list went up or came down.",
			},
		},
		"color-field-group": {
			name: "Color field group",
			description:
				"A list of colors, one field to a row, that can be added to, taken from and put in another order. The value is the same comma-separated list a swatch group takes.",
			props: {
				colors: { description: "The colors, one per line or separated by commas." },
				label: { description: "The words above the whole group." },
				addLabel: { description: "What the button at the end says." },
				helpText: { description: "What the page says underneath." },
				size: { description: "How big the rows are." },
				compact: { description: "A row with nothing but a swatch and the writing, for a long list." },
				colorSpace: { description: "The space the rows work in." },
				format: { description: "How each color is written back." },
				alpha: { description: "Lets the colors be see-through." },
				spacePicker: { description: "Lets the reader change the space from inside each picker." },
				variables: { description: "Lets a row hold a CSS variable rather than a color of its own." },
				maxColors: { description: "How many rows there may be. Zero is no limit." },
				disabled: { description: "Greys the whole group and takes it out of reach." },
				readOnly: { description: "Shows the colors without letting anyone change them." },
				dragging: { description: "Which row is being dragged. Worked out, not set." },
				dropAt: { description: "Where that row would land. Worked out, not set." },
			},
			events: {
				change: "A color changed, a row was added or removed, or the order changed.",
			},
			presets: {
				default: "Default",
				compact: "Compact",
				empty: "Empty",
				max: "Up to a limit",
				variables: "From the theme",
				helpText: "With help text",
				readOnly: "Read only",
				disabled: "Disabled",
			},
		},
		"color-field": {
			name: "Color field",
			description:
				"A text field holding a color, with a swatch at the end that opens a picker. Anything the browser reads is accepted — a hex, a name, an rgb — and what comes back out is written one way.",
			props: {
				clearable: { description: "Draws the cross that empties the field." },
				value: {
					description: "The color. Written in the chosen format once it reads as a color and the field is left.",
				},
				label: { description: "The words above the field." },
				placeholder: { description: "The ghost inside the field, before anything is typed." },
				size: { description: "How big the field is." },
				quiet: { description: "Draws it with a line under it rather than a box." },
				sideLabel: { description: "Puts the label beside the field rather than above it." },
				fullWidth: { description: "Lets the field take the whole width it is given." },
				disabled: { description: "The field takes nothing and is skipped by the keyboard." },
				readOnly: { description: "The color can be read and copied but not changed." },
				required: { description: "It has to be filled in before a form is sent." },
				validation: {
					description: "What the page says about the color. One that is not a color is wrong whatever this says.",
				},
				helpText: { description: "The line under the field." },
				errorText: { description: "The line under the field when the color is wrong, in place of the help." },
				name: { description: "What the field is called when it is sent with a form." },
				colorSpace: { description: "Which space the picker works in and the value is written in." },
				format: { description: "The shape the color is written in: hex, rgb, hsl or oklch." },
				alpha: { description: "Lets the color be see-through, and gives the picker an alpha slider." },
				spacePicker: { description: "Lets the reader change the color space from inside the picker." },
				mode: { description: "What the field is for: a whole color, a hue on its own, or an opacity on its own." },
				variables: {
					description: "Lets a CSS variable stand in for a color, kept as written and shown as it resolves.",
				},
				placeholderColor: { description: "A color shown in the swatch while the field is empty. Never written back." },
				resolved: { description: "What the variable in the field comes out as on this page. Worked out, not set." },
				chain: { description: "The variables the one in the field resolves through, in order. Worked out, not set." },
				palette: { description: "Colors offered before the area, one per line or separated by commas." },
				open: { description: "Whether the picker is up." },
			},
			events: {
				change: "The color settled: typed and finished with, or picked.",
				input: "The color while a slider is still moving, or while it is still being typed.",
				open: "The picker went up or came down.",
			},
			presets: {
				hue: "Hue only",
				opacity: "Opacity only",
				default: "Default",
				named: "A color by name",
				palette: "With colors to hand",
				alpha: "See-through",
				oklch: "In OKLCH",
				invalid: "Not a color",
				sideLabel: "Label beside it",
				disabled: "Disabled",
			},
		},
		table: {
			name: "Table",
			description:
				"Columns of values, with a head that can be sorted, rows that can be ticked, and rows that open for more underneath them. A column sorts as people read, or by a function the page gives it.",
			props: {
				columns: { description: "The columns, written as 'key=Name' one after another." },
				rows: {
					description:
						"The rows, one per line, cells separated by a bar. A line beginning with > is the detail of the row above it.",
				},
				label: { description: "What the table is of, read out with it." },
				size: { description: "Size of the text in the table." },
				density: {
					description: "How tall the rows are. Compact fits more on a screen; spacious is easier to read across.",
				},
				quiet: { description: "No outline around the whole table, for one that sits inside a panel of its own." },
				emphasized: { description: "Draws ticked rows in the accent color rather than grey." },
				striped: { description: "Shades every other row, so a wide row is easy to follow across the table." },
				plain: {
					description:
						"A table of data to read rather than a grid to work in: a screen reader hears a table with cells and row headers, not a grid that expects arrow keys and ticking. Sorting still works; ticking rows doesn't.",
				},
				sortable: {
					description:
						"Lets the columns be sorted: pressing a column's head sorts the rows by it, and pressing it again turns them round.",
				},
				sortRows: {
					description:
						"Whether the table reorders its own rows when sorted. Turn it off for a page that sorts them itself, on a server say, and only wants to hear which column and which way.",
				},
				sortColumn: { description: "Which column is sorted, by its key." },
				sortDirection: { description: "Which way that column is sorted." },
				selection: { description: "Whether rows can be ticked, and how many at once." },
				selected: { description: "Which rows are ticked, by their keys." },
				expandable: { description: "Lets rows open for their detail underneath them." },
				expanded: { description: "Which rows are open, by their keys." },
				stickyHeader: {
					description: "Keeps the head in place as the body scrolls under it. It needs a height to scroll inside.",
				},
				maxHeight: { description: "How tall the table may grow before it scrolls. 0 is as tall as it likes." },
			},
			presets: {
				default: "Default",
				sortable: "Sortable columns",
				picking: "Rows can be ticked",
				expandable: "Rows that open",
				sticky: "Head stays put",
				striped: "Striped rows",
				plain: "A table to read",
				compact: "Compact and quiet",
				spacious: "Spacious",
			},
			slots: {
				default: "`<TableRow>` and `<TableCell>` children, in place of the rows in rows.",
			},
			events: {
				sort: "When a column's head is pressed, with the column and which way it is now sorted.",
				change: "When a row is ticked or unticked, with every row now ticked.",
				expand: "When a row is opened or shut, with every row now open.",
			},
		},
		"swatch-group": {
			name: "Swatch group",
			description:
				"Multiple swatches laid out in a grid, wrapping onto the next line as they run out of room. The group is one tab stop, and the arrow keys move between the swatches inside it.",
			props: {
				colors: { description: "The colors, one per line or separated by commas, in any form CSS takes." },
				label: { description: "What the group is of, read out with it." },
				size: { description: "Size of every swatch in the group." },
				density: {
					description:
						"How much room there is between them. A tight grid reads as one surface of color; a loose one as separate things to choose from.",
				},
				selection: { description: "Whether colors can be picked, and how many at once." },
				selected: { description: "Which colors are picked, by the same names as the colors." },
				border: { description: "The outline every swatch in the group is drawn with." },
				rounding: { description: "How round the corners of every swatch are." },
				disabled: { description: "Greys the whole group out." },
				active: { description: "Which swatch the arrow keys are on." },
			},
			presets: {
				default: "Default",
				picked: "One picked",
				compact: "Tightly packed",
				multiple: "Multiple",
				round: "Fully round",
				disabled: "Disabled",
			},
			slots: {
				default: "`<Swatch>` children, in place of the colors in colors.",
			},
			events: {
				change: "When a color is picked or unpicked, with everything now picked.",
			},
		},
		swatch: {
			name: "Swatch",
			description:
				"One color, or one image, as a small block the reader can pick. It is a button, because picking a color is doing something, and it says what the color is called rather than leaving a screen reader with an unnamed square.",
			props: {
				color: { description: "The color it shows, in any form CSS takes." },
				image: {
					description: "An image in place of a color, for a pattern or a photo. A swatch shows one or the other.",
				},
				label: { description: "What the color is called, read out in place of the value." },
				size: { description: "Size of the swatch." },
				shape: { description: "A square, or a rectangle where it stands beside a name as a row in a list." },
				rounding: { description: "How round its corners are." },
				border: {
					description:
						"The outline around it. A light one is for a dark background; none at all is for a grid where every edge is another swatch.",
				},
				selected: { description: "Draws it as picked." },
				nothing: { description: "No color at all, which is drawn as a slash." },
				mixed: {
					description: "Multiple things are picked and they are not all the same color, which is drawn as a dash.",
				},
				disabled: { description: "Greys it out and does nothing when pressed." },
				value: { description: "What it stands for, where the color shown is not the thing itself." },
			},
			presets: {
				default: "Default",
				selected: "Picked",
				rectangle: "A rectangle",
				round: "Fully round",
				lightBorder: "Light outline",
				nothing: "No color",
				mixed: "Multiple colors",
				disabled: "Disabled",
			},
			events: {
				click: "When it is pressed, with what it stands for.",
			},
		},
		"tag-group": {
			name: "Tag group",
			description:
				"Multiple tags laid out in a row, wrapping onto the next line as they run out of room. The group is one tab stop, and the arrow keys move between the tags inside it; Backspace takes one away where the group says they can be.",
			props: {
				invalid: {
					description:
						"Every tag in Spectrum's invalid style, for a list the form turned down as a whole. Tags written as children say for themselves.",
				},
				tags: { description: "The tags, one per line or separated by commas." },
				label: { description: "What the group is of, read out with it." },
				size: { description: "Size of every tag in the group." },
				removable: { description: "Gives every tag a cross." },
				selection: { description: "Whether tags can be picked, and how many at once." },
				selected: { description: "Which tags are picked, by the same names as the tags." },
				emphasized: { description: "Draws picked tags in the accent color rather than grey." },
				disabled: { description: "Greys the whole group out." },
				active: { description: "Which tag the arrow keys are on." },
			},
			presets: {
				invalid: "Invalid",
				default: "Default",
				removable: "With crosses",
				picking: "Multiple",
				oneAtATime: "Single",
				small: "Small",
				disabled: "Disabled",
			},
			slots: {
				default: "`<Tag>` children, in place of the words in tags.",
			},
			events: {
				change: "When a tag is picked or unpicked, with everything now picked.",
				remove: "When a tag's cross is pressed, with what is left.",
			},
		},
		tag: {
			name: "Tag",
			description:
				"One thing that has been chosen or applied, drawn as a chip, with an optional mark in front of it and a cross to take it away. A tag with a cross is a choice the reader can undo; one without is a label.",
			props: {
				label: { description: "The words of the tag." },
				size: { description: "Size of the tag." },
				icon: { description: "A workflow icon in front of the words." },
				avatar: {
					description:
						"A face in front of the words, where the tag stands for a person. A tag shows a face or a symbol, not both.",
				},
				removable: {
					description: "Puts a cross at the end. It reports that the tag should go and takes nothing away by itself.",
				},
				selected: { description: "Draws it as picked." },
				emphasized: { description: "Draws a picked tag in the accent color rather than grey." },
				invalid: { description: "Something is wrong with this one — too many, not allowed, not found." },
				disabled: { description: "Greys it out and does nothing when pressed." },
				value: {
					description:
						"What it stands for, where the words shown are not the thing itself. It is what goes out with the remove event.",
				},
				listRole: {
					description:
						"What this tag is in the list around it. A tag on its own has none: 'listitem' outside a list is a lie a checker will catch.",
				},
				color: {
					description: "Which of the Badge's colors this tag takes. `none` is the ordinary grey one.",
				},
				soft: {
					description: "The same color held back: a tint behind the words rather than under them.",
				},
				ownColor: {
					description:
						"A color of the page's own, as any CSS color. It beats `color`, and it beats `--mod-tag-color` set in a stylesheet.",
				},
			},
			presets: {
				default: "Default",
				removable: "With a cross",
				icon: "With an icon",
				avatar: "With a face",
				selected: "Picked",
				invalid: "Something is wrong",
				disabled: "Disabled",
			},
			slots: {
				default: "The words of the tag, where they are not plain text.",
			},
			events: {
				remove: "When the cross is pressed, with what the tag stands for.",
			},
		},
		"text-field": {
			name: "Text field",
			description:
				"One line of writing, with its name above or beside it and its help underneath. It says what kind of writing it takes, which decides the keyboard a phone offers and what a browser will fill in.",
			props: {
				clearable: { description: "Draws a cross at the end of the field that empties it." },
				clearLabel: {
					description:
						'What that cross is called, for a reader who cannot see it. Empty, it is called "Clear the writing".',
				},
				label: { description: "The name of the field, read out with it." },
				ariaLabel: {
					description:
						'What the field is called where it shows no label: read out instead, never drawn. Without it a screen reader hears "Text field".',
				},
				placeholder: {
					description:
						"Grey words in the empty field. They go when writing starts, so anything still needed belongs in the label or the help text.",
				},
				value: { description: "What the field holds." },
				type: { description: "What kind of writing it takes." },
				size: { description: "Size of the field." },
				quiet: { description: "Draws it as a single underline rather than a box." },
				sideLabel: { description: "Puts the name beside the field rather than above it." },
				fullWidth: { description: "Takes the whole width it is given." },
				validation: { description: "Whether what the field holds has been checked, and how it came out." },
				helpText: { description: "Words under the field saying what is expected." },
				errorText: { description: "Words under the field while what it holds is wrong, in place of the help text." },
				maxLength: { description: "The most characters it takes. 0 is no limit." },
				showCount: { description: "Shows how much is left of the limit, at the end of the name's row." },
				required: { description: "Marks it as one that must be filled in." },
				readOnly: { description: "Shows what it holds but takes no writing." },
				disabled: { description: "Greys it out and takes no writing." },
				name: { description: "What a form sends it under." },
				autoComplete: { description: "What the browser may fill in here." },
				pattern: { description: "The pattern a form checks the writing against." },
			},
			presets: {
				default: "Default",
				help: "With a count and help",
				invalid: "Invalid",
				valid: "Valid",
				quiet: "Quiet",
				sideLabel: "Name beside it",
				readOnly: "Read only",
				disabled: "Disabled",
			},
			events: {
				input: "Every keystroke, with what the field now holds.",
				change: "When writing stops, with what the field holds.",
			},
		},
		"text-area": {
			name: "Text area",
			description:
				"Multiple lines of writing, with its name above or beside it and its help underneath. It can be dragged bigger, or it can grow with the writing, which is the same control measuring itself after every keystroke.",
			props: {
				clearable: { description: "Draws a cross in the top corner that empties the area. Off by default." },
				label: { description: "The name of the area, read out with it." },
				placeholder: { description: "Grey words in the empty area. They go when writing starts." },
				value: { description: "What the area holds." },
				size: { description: "Size of the area." },
				rows: {
					description:
						"How many lines it is drawn at before it is written in. 0 leaves it to Spectrum's smallest height.",
				},
				grows: { description: "It grows as the writing does, rather than scrolling inside a fixed height." },
				resize: {
					description:
						"Which way the reader may drag it bigger. An area that grows, and a quiet one, are never dragged.",
				},
				quiet: { description: "Draws it as a single underline rather than a box." },
				sideLabel: { description: "Puts the name beside the area rather than above it." },
				fullWidth: { description: "Takes the whole width it is given." },
				validation: { description: "Whether what the area holds has been checked, and how it came out." },
				helpText: { description: "Words under the area saying what is expected." },
				errorText: { description: "Words under the area while what it holds is wrong, in place of the help text." },
				maxLength: { description: "The most characters it takes. 0 is no limit." },
				showCount: { description: "Shows how much is left of the limit, at the end of the name's row." },
				required: { description: "Marks it as one that must be filled in." },
				readOnly: { description: "Shows what it holds but takes no writing." },
				disabled: { description: "Greys it out and takes no writing." },
				name: { description: "What a form sends it under." },
			},
			presets: {
				default: "Default",
				counted: "With a count",
				grows: "Grows with the writing",
				invalid: "Invalid",
				quiet: "Quiet",
				fixed: "Fixed height",
				readOnly: "Read only",
				disabled: "Disabled",
			},
			events: {
				input: "Every keystroke, with what the area now holds.",
				change: "When writing stops, with what the area holds.",
			},
		},
		switch: {
			name: "Switch",
			description:
				"A setting that takes effect the moment it is flicked. Use it where there is nothing to confirm; a checkbox is for a choice a form will send later.",
			props: {
				label: { description: "The words beside the switch, saying what it turns on." },
				size: { description: "Size of the switch and its words." },
				checked: { description: "Whether it is on." },
				emphasized: { description: "The accented switch, for a setting that carries weight." },
				readOnly: {
					description: "It can be read and reached but not flicked; the pointer says so, and a screen reader is told.",
				},
				disabled: { description: "It cannot be read or flicked." },
				labelFirst: { description: "The words come first and the switch sits at the end, for a column of settings." },
				name: { description: "What a form would send it under." },
				value: { description: "What a form would send when it is on." },
				fullWidth: { description: "It fills the column it is in rather than the width of its own words." },
				helpText: {
					description: "The words underneath, for what the label cannot say on its own.",
				},
			},
			presets: {
				default: "Default",
				on: "On",
				settingsRow: "A row of settings",
				readOnly: "Read-only",
				disabled: "Disabled",
			},
			events: {
				change: "It was flicked, with whether it is now on and the value it carries.",
			},
		},
		search: {
			name: "Search",
			description:
				"A field with a magnifier in it and a cross for emptying it. It can offer what can be searched for as you type, and hold what has already been searched for as chips.",
			props: {
				ariaLabel: {
					description:
						"What the field is called when there is no visible label, read out as its name: in a toolbar, say.",
				},
				clearable: { description: "Draws the cross that empties the search." },
				value: { description: "What is in the field." },
				placeholder: { description: "The grey words in an empty field." },
				defaultValue: {
					description:
						"What a search falls back to with nothing typed, shown where a placeholder would be when there is none.",
				},
				label: { description: "What the field is for, written above it." },
				size: { description: "Size of the field, its magnifier and its cross." },
				quiet: { description: "No border until it is hovered or has the keyboard." },
				disabled: { description: "The field cannot be read or typed in." },
				readOnly: { description: "The field can be read but not typed in." },
				loading: { description: "A search is already running: the cross is a spinner until it comes back." },
				fullWidth: { description: "The field takes the whole width it is given." },
				fullHeight: {
					description: "A taller field with a larger magnifier, for a search that is the point of the page.",
				},
				name: { description: "What a form would send the text under." },
				inputType: {
					description: "What the field takes: a date field gives a date picker, a number field a number pad.",
				},
				validation: { description: "Whether what is in the field passed, failed, or has not been judged." },
				helpText: { description: "The words under the field: what is expected." },
				errorText: { description: "The words under the field while it is invalid, in place of the help text." },
				tags: {
					description:
						"What has already been searched for, as chips in the field: one per line or separated by commas.",
				},
				tagsRemovable: { description: "Each chip carries a cross that takes it off." },
				tagsReorderable: {
					description: "The chips can be dragged into another order, for a search where the order is the query.",
				},
				collects: { description: "A row picked from the list becomes a chip rather than filling the field." },
				suggestions: {
					description:
						"What can be searched for: one per line or separated by commas. Typing narrows it, matched anywhere in a word rather than only at its start.",
				},
				external: {
					description:
						"The page narrows the suggestions itself — they arrive already filtered, so the list is shown as it came.",
				},
				suggestionsLoading: {
					description:
						"The suggestions are on their way: the list says it is waiting rather than that there is nothing.",
				},
				open: { description: "The list under the field is up." },
				highlighted: { description: "Which row of the list the keyboard is on." },
				limit: { description: "The most rows to offer at once." },
			},
			presets: {
				default: "Default",
				suggestions: "With suggestions",
				collecting: "Collecting chips",
				loading: "Searching",
				waiting: "Waiting for suggestions",
				quiet: "Quiet",
				fullHeight: "Full height",
				invalid: "Invalid",
				disabled: "Disabled",
			},
			events: {
				input: "The field was typed in, with what is in it now.",
				search: "Enter was pressed with no row to take, so the text is the search.",
				select: "A row was taken from the list.",
				clear: "The cross emptied the field.",
				tags: "A chip was added, taken off or moved, with the whole row as it now stands.",
				open: "The list opened or shut.",
			},
		},
		"side-nav": {
			demo: {
				overview: "Overview",
				reports: "Reports",
				settings: "Settings",
				recent: "Recent",
				all: "Everything",
				daily: "Daily",
				weekly: "Weekly",
			},
			name: "Side navigation",
			description:
				"The list of pages down the side of an app. The rows are written as children, each a link to a page or a heading over a group of them.",
			props: {
				multiLevel: { description: "Rows can hold rows of their own, drawn indented under them." },
				hasIcon: {
					description: "Every row keeps room for an icon, so their words line up whether or not each has one.",
				},
				label: { description: "What the whole list is for, read out as its name." },
				value: { description: "Which row is the page the reader is on, matched against each row's value or link." },
				disabled: { description: "No row can be pressed." },
			},
			presets: {
				default: "Default",
				icons: "With icons",
				multiLevel: "Groups and headings",
				disabled: "Disabled",
			},
			slots: {
				default: "The rows: a SideNavItem each, with a label and a link or a value, or a heading with rows inside it.",
			},
			events: {
				select: "A row was pressed, with its value, its words and its link.",
			},
		},
		"split-view": {
			demo: {
				pane1: "Navigation",
				pane2: "Content",
				pane3: "Details",
				pane4: "Notes",
			},
			name: "Split view",
			description:
				"Two to four panes with a bar between each pair that shares the room out. The reader drags a bar to give more of the window to whichever side they are working in.",
			props: {
				split: { description: "How much of the room the first pane takes, as a percentage." },
				min: { description: "The least the first pane can be given." },
				max: { description: "The most the first pane can be given." },
				vertical: { description: "One pane above the other rather than side by side." },
				resizable: { description: "The bar can be dragged. Off, it is only a line between the panes." },
				collapsible: {
					description:
						"A pane either side of the bar can be folded away entirely, by dragging the bar past that pane's minimum or pressing Enter on it. Folding is for two panes: three or four resize but none folds away.",
				},
				collapsed: { description: "A pane is folded away." },
				collapsedSide: { description: "Which pane is folded: the one before the bar or the one after it." },
				sizes: {
					description:
						"One percentage per pane, for three or four of them. Empty, they share the room equally; two panes use the split instead.",
				},
				gripper: { description: "The bar is drawn with a grip, so it reads as something to take hold of." },
				panes: { description: "How many panes this demo shows. The view itself counts the children it is given." },
				label: { description: "What the bar is called, for a screen reader." },
				step: { description: "How far one arrow key moves the bar." },
				disabled: { description: "The bar cannot be moved." },
			},
			presets: {
				default: "Default",
				plain: "A bare bar",
				vertical: "One above the other",
				collapsible: "Foldable first pane",
				fixed: "Fixed",
				three: "Three panes",
				four: "Four panes",
			},
			slots: {
				default: "The panes, in order. A bar appears between each pair of them, up to four panes.",
			},
			events: {
				input: "The bar is moving, with where it is.",
				change: "The bar was let go, with where it landed and whether a pane is folded away.",
			},
		},
		slider: {
			name: "Slider",
			description:
				"A number picked by sliding a handle along a track. For a figure whose feel matters more than its digits — a volume, a price ceiling, how soft a brush is.",
			props: {
				fillColor: {
					description:
						"The color of the filled part of the track, or of the span between a range's handles, as any CSS color. Empty is Spectrum's own.",
				},
				value: { description: "The handle's number. On a range, the first handle's." },
				secondValue: {
					description:
						"The second handle's number, on a range. The two are not kept in order: either can be dragged past the other.",
				},
				min: { description: "The lowest it goes." },
				max: { description: "The highest it goes." },
				step: { description: "How far one arrow key, or one notch of a drag, moves a handle." },
				range: { description: "Two handles, with the span between them filled: a from and a to." },
				ramp: {
					description:
						"The track is drawn as a wedge, growing from nothing to its full thickness — for something with no natural units.",
				},
				filled: { description: "The track is colored from one end up to the handle." },
				fillFrom: {
					description: "Where the fill starts, for a slider that runs either side of a middle, like a balance control.",
				},
				label: { description: "What the number is for, written above the track." },
				showValue: { description: "The number itself, at the end of the label row." },
				sideLabel: { description: "The label beside the track rather than above it." },
				ticks: { description: "How many marks along the track, evenly spaced." },
				tickLabels: {
					description:
						"Words under the marks: one per line or separated by commas. Leave one empty to label only some of them.",
				},
				size: { description: "Size of the handle and the track." },
				disabled: { description: "The handles cannot be moved." },
				name: { description: "What a form would send the number, or the two numbers, under." },
			},
			presets: {
				fillColor: "A fill color of its own",
				default: "Default",
				filled: "Filled track",
				fromMiddle: "Filled from the middle",
				range: "Range",
				ramp: "Ramp",
				ticks: "Ticks and labels",
				sideLabel: "Label beside it",
				disabled: "Disabled",
			},
			events: {
				input: "A handle is moving, with the number it is passing through.",
				change: "A handle was let go, with the number it landed on.",
			},
		},
		"split-button": {
			demo: {
				acted: "Saved",
				copy: "Save a copy",
				template: "Save as template",
				export: "Export as PDF",
			},
			name: "Split button",
			description:
				"One button that does the usual thing, joined to a smaller one that opens the rest. Two buttons rather than one with two jobs: a reader expects the main half to act, not to open a list.",
			props: {
				label: { description: "What the main half says, and what it does." },
				icon: { description: "A workflow icon's name, drawn before the words on the main half." },
				variant: { description: "Color and meaning, the same set the Button has." },
				treatment: { description: "Filled or outlined, as on the Button." },
				size: { description: "Size of both halves." },
				side: { description: "Which end the chevron sits on." },
				open: { description: "Whether the list is up." },
				disabled: { description: "Neither half can be pressed." },
				actionDisabled: {
					description:
						"The main half is off while the list stays open for business — a page with nothing to do by default but plenty to choose from.",
				},
				menuLabel: { description: "What the chevron half is called, for a screen reader." },
			},
			presets: {
				default: "Default",
				secondary: "Secondary, outlined",
				left: "Chevron on the left",
				actionOff: "Main half off",
				disabled: "Disabled",
			},
			slots: {
				default: "What the chevron opens: a Menu, or anything else.",
			},
			events: {
				action: "The main half was pressed.",
				select: "A row in the list was picked; the list shuts behind it.",
				open: "The list opened or shut.",
			},
		},
		stepper: {
			name: "Stepper",
			description:
				"A number with two little buttons that walk it. For a figure a reader nudges — copies, seats, a zoom level — rather than one they type from scratch.",
			props: {
				value: { description: "The number itself. Whatever it is set from, it lands on a step and inside its bounds." },
				min: { description: "The lowest it goes." },
				max: { description: "The highest it goes." },
				step: {
					description: "How far one press, or one arrow key, moves it. Fractions are fine: `0.25` counts in quarters.",
				},
				label: { description: "What the number is for, written above the field." },
				size: { description: "Size of the field and its buttons." },
				quiet: { description: "No border until it is hovered or has the keyboard." },
				autoWidth: { description: "The field is only as wide as its number, rather than a fixed width." },
				typable: {
					description: "The number can be typed as well as stepped. Off, the buttons are the only way to move it.",
				},
				disabled: { description: "The number cannot be read or changed." },
				readOnly: { description: "The number can be read but not changed." },
				validation: { description: "Whether what is in the field passed, failed, or has not been judged." },
				helpText: { description: "The words under the field: what is expected." },
				errorText: { description: "The words under the field while it is invalid, in place of the help text." },
				name: { description: "What a form would send the number under." },
			},
			presets: {
				default: "Default",
				quiet: "Quiet",
				fractions: "Counting in quarters",
				buttonsOnly: "Buttons only",
				invalid: "Invalid",
				disabled: "Disabled",
			},
			events: {
				change: "The number moved, by a press, a key, or typing.",
			},
		},
		steplist: {
			name: "Steplist",
			description:
				"How far through something the reader is — a checkout, a wizard, a form in parts. Everything before the current step is drawn as done, everything after it as still to come.",
			props: {
				steps: {
					description:
						"The steps: one per line or separated by commas, ending in `!` for a step that cannot be jumped to.",
				},
				at: { description: "Which step the reader is on, counting from zero." },
				showLabels: {
					description:
						"The words under each marker. Off, they are still there for a screen reader and for the tooltip.",
				},
				interactive: { description: "The steps can be jumped to, which makes every marker a button." },
				small: { description: "Smaller markers and tighter spacing, for a list that is part of something else." },
				tooltip: { description: "The step's words on hover, for a list drawn without labels." },
				label: { description: "What the whole list is for, read out as its name." },
			},
			presets: {
				default: "Default",
				interactive: "Steps you can jump to",
				markersOnly: "Markers only",
				small: "Small",
			},
			events: {
				change: "The reader moved to another step, with its number and its words.",
			},
		},
		"status-light": {
			name: "Status light",
			description:
				"A colored dot with words beside it, for the state of something — a build, a service, a document. The words are the status; the color repeats them.",
			props: {
				ownColor: {
					description:
						"A color of the page's own for the dot, in place of the variant's. The words still carry the status.",
				},
				label: {
					description:
						"The status, in words. A light without them tells a reader who cannot sort green from red nothing at all.",
				},
				variant: {
					description:
						"Color and meaning. The first six are read as meaning; the rest are colors for telling one kind of thing from another.",
				},
				size: { description: "Size of the dot and its words." },
				disabled: { description: "The thing it describes is not in play." },
				live: {
					description:
						"Announce the status when it changes under the reader. Off for a light that is simply part of the page.",
				},
			},
			presets: {
				ownColor: "A color of its own",
				default: "Default",
				positive: "Positive",
				notice: "Notice",
				negative: "Negative",
				color: "One of the colors",
				disabled: "Disabled",
			},
			slots: {
				default: "The words, in place of the `label` prop.",
			},
		},
		"quick-actions": {
			name: "Quick actions",
			description:
				"The little bar of buttons that appears over a thing — a card, a picture, a row — with the two or three things you would do to it.",
			props: {
				open: { description: "Whether the bar is up. A page usually leaves this to onHover." },
				onHover: {
					description:
						"Show the bar while the pointer is over the thing it belongs to, or while anything in there has the keyboard.",
				},
				placement: { description: "Which corner of that thing it sits in." },
				label: { description: "What the set of buttons is for, read out as the name of the group." },
				overlay: {
					description:
						"A scrim behind the buttons, for a bar over a picture where they would otherwise have nothing to stand on.",
				},
				disabled: { description: "No bar at all. Not a dimmed one — a disabled bar is simply not drawn." },
			},
			presets: {
				default: "Default",
				bottomStart: "Bottom left",
				overlay: "Over a picture",
				always: "Always showing",
			},
			slots: {
				default: "The buttons: ActionButton, usually icon-only and quiet.",
			},
			demo: {
				edit: "Edit",
				delete: "Delete",
				hover: "Hover or tab in",
			},
		},
		rating: {
			name: "Rating",
			description:
				'A row of stars, some of them filled. It is a slider rather than a set of buttons, so a reader hears "3 of 5" and the arrow keys work the way they do elsewhere.',
			props: {
				value: { description: "How many stars are filled." },
				max: { description: "How many stars there are." },
				label: { description: "What is being rated. A rating without one is a row of stars nobody can place." },
				emphasized: { description: "The accented star Spectrum uses where the rating carries weight." },
				readOnly: { description: "Shown, read out, and not to be changed. Unlike disabled it stays in the tab order." },
				disabled: { description: "Cannot be rated." },
				name: { description: "The name a form would send the value under." },
			},
			presets: {
				default: "Default",
				emphasized: "Emphasized",
				readOnly: "Read-only",
				outOfTen: "Out of ten",
				disabled: "Disabled",
			},
			events: {
				change: "The rating changed, with its new value.",
			},
		},
		radio: {
			name: "Radio group",
			description:
				"A set of radio buttons: one question, one answer. The group holds the value and hands every button the same size and treatment.",
			props: {
				label: { description: "What the set as a whole is asking. Read out as the group's name." },
				value: { description: "The value of the button that is picked." },
				horizontal: { description: "The buttons in a row rather than down the page." },
				size: { description: "Size of the buttons and their words." },
				emphasized: { description: "The accented dot Spectrum uses where the choice carries weight." },
				validation: {
					description: "Whether a page says the answer is good or bad. Draws the ring and tells a screen reader.",
				},
				readOnly: { description: "Shown, read out, and not to be changed. Unlike disabled it stays in the tab order." },
				disabled: { description: "Cannot be answered." },
				required: { description: "Marks the question as one that has to be answered." },
				name: { description: "The name every button is sent under in a form. Left empty, the group makes one up." },
				sideLabel: { description: "The label beside the buttons rather than above them." },
				helpText: { description: "The words under the set: what is expected." },
				errorText: { description: "The words under the set while it is invalid, in place of the help text." },
			},
			presets: {
				default: "Default",
				horizontal: "In a row",
				emphasized: "Emphasized",
				invalid: "Invalid",
				readOnly: "Read-only",
			},
			slots: {
				default: "The buttons: Radio, each with its own label and value.",
			},
			events: {
				change: "A button was picked, with its value.",
			},
			demo: {
				email: "By email",
				text: "By text",
				none: "Not at all",
			},
		},
		"progress-bar": {
			name: "Progress bar",
			description:
				"How far through a job something is. With no value it is the sliding bar, for a job whose length is not known yet.",
			props: {
				ownColor: {
					description: "A color of the page's own for the fill, in place of the default blue.",
				},
				value: {
					description: "How far along the job is, between min and max. Left out, the bar slides instead of filling.",
				},
				min: { description: "The number the track starts at." },
				max: { description: "The number the track ends at." },
				label: { description: "What the job is. A bar without one is a bar nobody can read." },
				size: { description: "Height of the track and size of the words." },
				indeterminate: { description: "The sliding bar, even though a value was given." },
				showValue: { description: "Draws how far along it is at the end of the label line." },
				valueLabel: { description: "The words for the value, when a percentage is not what the number means." },
				sideLabel: { description: "The label beside the bar rather than above it." },
				staticWhite: { description: "White whatever the theme says, for a bar on a picture or a colored panel." },
			},
			presets: {
				ownColor: "A color of its own",
				default: "Default",
				indeterminate: "No value yet",
				sideLabel: "Label beside it",
				ownWords: "Words of its own",
				large: "Large",
			},
			slots: {
				default: "Words for the label, in place of the `label` prop.",
			},
		},
		picker: {
			name: "Picker",
			description:
				"A button that says what is picked and opens a list of what else there is — a select, with Spectrum's rows and marks instead of the browser's. Drawn as a field or as a picker button, with one answer or multiple.",
			props: {
				options: {
					description:
						"The rows to choose between: one per line or separated by commas, `value=Label` where the value differs from the words, ending in `!` for a row that cannot be picked.",
				},
				value: { description: "The value of the row that is picked, in the single form." },
				values: {
					description:
						"The values of the rows that are picked, comma separated, in the multiple form. `value` is left alone, so a page can move between the two forms without losing either.",
				},
				multiple: { description: "Multiple rows can be picked at once. The list stays open as they are." },
				selectedWord: {
					description:
						'The word after the count once more than one row is picked: "3 selected", "3 foods". One row shows its own words instead.',
				},
				allSelector: {
					description:
						'A row above the rest that means all of them — a filter\'s "no filter". Picking it clears the others.',
				},
				allSelectorText: { description: "What that row says, and what the button says while nothing else is picked." },
				label: { description: "What the picker is called, above the button or beside it." },
				placeholder: { description: "What the button says with nothing picked and no all-row." },
				size: { description: "Size of the button and its rows." },
				asButton: {
					description:
						"Drawn as Spectrum's picker button with this list under it, rather than as a field of its own — the shape for a toolbar or the end of somebody else's field.",
				},
				buttonRounded: { description: "The button form with corners all the way round, joined to nothing." },
				direction: { description: "Which end of a field the button form is joined to." },
				iconOnly: { description: "The button form with no words at all, just the mark." },
				icon: {
					description:
						"The mark in the button. Empty is the chevron every picker wears; any other value is a workflow icon's name.",
				},
				fullWidth: { description: "As wide as whatever holds it." },
				sideLabel: { description: "The label beside the button rather than above it." },
				quiet: { description: "No border or background until it is hovered." },
				loading: {
					description:
						"The rows are on their way: a spinner in place of the chevron, and the list will not open until they are here.",
				},
				open: { description: "Whether the list is up." },
				disabled: { description: "Cannot be opened or picked from." },
				readOnly: { description: "Shows what is picked and will not open." },
				validation: {
					description:
						"Whether a page says the answer is good or bad. Draws Spectrum's mark and tells a screen reader.",
				},
				helpText: { description: "The words under the field: what is expected." },
				errorText: { description: "The words under the field while it is invalid, in place of the help text." },
			},
			presets: {
				default: "Default",
				picked: "Something picked",
				multiple: "Multiple",
				allSelector: "With an all-row",
				asButton: "As a picker button",
				iconOnly: "Just the mark",
				loading: "Rows on their way",
				quiet: "Quiet",
				invalid: "Invalid",
			},
			events: {
				change: "A row was picked, with the value, every picked value, and the words the button now shows.",
				open: "The list opened or shut.",
			},
		},
		"picker-button": {
			name: "Picker button",
			description:
				"The little button on the end of a field that opens what the field chooses from — a combo box's list, a date picker's calendar, a picker's menu.",
			props: {
				size: { description: "Size of the button, matching the field it is joined to." },
				position: {
					description:
						"Which edge of a field it is joined to. Standalone is the button on its own, with corners all the way round.",
				},
				icon: {
					description:
						"The mark in it: chevron or calendar, both drawn by the component, or the name of a workflow icon to load.",
				},
				label: {
					description:
						"Words beside the mark, for a button that is a picker in its own right rather than the end of a field.",
				},
				quiet: { description: "No border or background until it is hovered." },
				rounded: { description: "Corners all the way round, for a button joined to nothing." },
				open: { description: "Whether what it opens is up. Draws the pressed state." },
				invalid: { description: "The field it belongs to has something wrong with it." },
				disabled: { description: "Cannot be pressed." },
				focusable: {
					description:
						"The button takes the keyboard. Off inside a field, where the field takes it and the arrow keys open the list.",
				},
			},
			presets: {
				default: "Default",
				calendar: "Calendar mark",
				withLabel: "With words",
				quietOpen: "Quiet, open",
			},
			events: {
				click: "The button was pressed.",
			},
		},
		popover: {
			name: "Popover",
			description:
				"A card that hangs off something and sits above everything else on the page. The library's menus, lists and calendars are all this with something different inside.",
			props: {
				open: { description: "Whether the popover is up." },
				placement: {
					description:
						"Which side of its anchor it hangs off. It flips to the opposite side when there is no room for it.",
				},
				alignment: { description: "Which edge of the anchor it lines up with, on the other axis." },
				tip: { description: "Draw Spectrum's little triangle pointing back at the anchor." },
				card: {
					description:
						"Paint a card around the content. Off for content that paints its own, where the popover is position and nothing else.",
				},
				gap: { description: "Space between the anchor and the popover, in pixels." },
				matchWidth: { description: "Take the anchor's width exactly, the way a list sits under its field." },
				minWidth: { description: "Never be narrower than the anchor, the way a menu sits under its button." },
				dismissable: {
					description: "Escape and a press outside put it away. Off for a popover the page closes itself.",
				},
				label: {
					description:
						"What the popover is called, for a screen reader, when it is a thing of its own rather than a list belonging to a field.",
				},
			},
			presets: {
				default: "Default",
				withTip: "With a tip",
				beside: "Beside its anchor",
				above: "Above its anchor",
			},
			slots: {
				default: "Whatever goes in the popover.",
			},
			events: {
				open: "The popover went up or came down, by any route.",
				dismiss: "The reader put it away: Escape, a press outside, or Tab.",
			},
			demo: {
				open: "Show the popover",
				text: "A popover holds anything a page wants to put beside something: a few words, a form, a list.",
			},
		},
		"miller-columns": {
			name: "Miller columns",
			description:
				"A tree walked sideways: each column lists what the row picked in the column before it holds, so the whole path from the top stays on screen.",
			props: {
				items: {
					description: "The tree: rows with rows under them.",
				},
				path: {
					description: "Which row is picked in each column, from the left. Written as the reader walks it.",
				},
				selected: {
					description:
						"The rows ticked, when it is selectable. Ticking a folder ticks everything it holds, and a folder is ticked itself only when all of it is.",
				},
				label: {
					description: "What the whole thing is called, for a screen reader.",
				},
				selectable: {
					description: "A tick on every row, for picking multiple things rather than walking to one.",
				},
				columnWidth: {
					description: "How wide each column is.",
				},
				height: {
					description: "How tall the columns are.",
				},
			},
			presets: {
				default: "Default",
				selectable: "With ticks",
				narrowColumns: "Narrow columns",
				tall: "Tall",
			},
			events: {
				choose: "A row was picked, with its column, its value and the path to it.",
				select: "A row was ticked or unticked.",
			},
			demo: {
				projects: "Projects",
				twentySix: "2026",
				twentyFive: "2025",
				music: "Music",
			},
		},

		pagination: {
			name: "Pagination",
			description:
				"The way through a list too long for one screen, in the three shapes Spectrum draws: Previous and Next, a box to type a page number into, or a numbered button per page.",
			props: {
				variant: {
					description: "Which of the three shapes to draw.",
				},
				page: {
					description: "The page being looked at, counted from 1.",
				},
				total: {
					description: "How many pages there are.",
				},
				size: {
					description: "Size of the buttons.",
				},
				label: {
					description: "What the whole thing is called, for a screen reader.",
				},
				siblings: {
					description: "How many numbered buttons to draw either side of the current page, before a gap.",
				},
				previousLabel: {
					description: "What the button to the page before is called.",
				},
				nextLabel: {
					description: "What the button to the page after is called.",
				},
				pageLabel: {
					description: "What the page field is called, for a screen reader.",
				},
				ofLabel: {
					description: "The word between the page number and how many pages there are.",
				},
				disabled: {
					description: "Switched off: nothing can be pressed or typed.",
				},
			},
			presets: {
				default: "Default",
				explicit: "Type a page number",
				numbered: "A button per page",
				fewPages: "Few enough to draw",
				disabled: "Disabled",
			},
			events: {
				change: "The page changed, with the page it landed on.",
			},
		},

		modal: {
			name: "Modal",
			description:
				"The box that comes up over a dimmed page, holding whatever you put in it. A Dialog is the box with a heading and buttons; this is the container around content of your own.",
			props: {
				open: {
					description: "Whether the box is up.",
				},
				size: {
					description: "How much of the window it takes. The last two fill it.",
				},
				label: {
					description: "What the box is called, for a screen reader.",
				},
				dismissable: {
					description: "A press on the dimmed page behind closes it.",
				},
				dismissOnEscape: {
					description: "Escape closes it. Off for something that has to be answered.",
				},
				responsive: {
					description: "On a phone-sized window, fill the screen rather than floating in the middle of it.",
				},
			},
			presets: {
				cannotEscape: "Escape will not close it",
				default: "Default",
				large: "Large, dismissable",
				fullscreen: "Filling the window",
			},
			slots: {
				default: "Whatever goes in the box.",
			},
			events: {
				close: "The box has gone — by Escape, by a press on the dimmed page, or by being told to.",
			},
			demo: {
				open: "Open it",
				close: "Close",
				heading: "Pick a plan",
				text: "Everything in Standard, plus the things you asked for.",
			},
		},

		meter: {
			name: "Meter",
			description:
				"A bar showing how much of something is left or used up — storage, a quota, a battery — in a color that says whether that is fine or not.",
			props: {
				ownColor: {
					description:
						"A color of the page's own for the fill, in place of the variant's. A meter whose color means something should use a variant instead.",
				},
				label: {
					description: "What is being measured. A meter without one is a bar nobody can read.",
				},
				value: {
					description: "Where the bar is filled to, between the smallest and largest it can show.",
				},
				min: {
					description: "The number the bar is empty at.",
				},
				max: {
					description: "The number the bar is full at.",
				},
				variant: {
					description: "What the number means: nothing in particular, plenty left, getting tight, or run out.",
				},
				size: {
					description: "How thick the bar is.",
				},
				showValue: {
					description: "Draw how far along it is at the end of the label line.",
				},
				valueLabel: {
					description: "The words for the value, where a percentage is not what the number means.",
				},
				sideLabel: {
					description: "Put the label beside the bar rather than above it.",
				},
				fullWidth: {
					description: "Stretch the bar across whatever width it is given, instead of Spectrum's fixed one.",
				},
				staticWhite: {
					description: "White whatever the theme says, for a meter on a picture or a colored panel.",
				},
			},
			presets: {
				ownColor: "A color of its own",
				default: "Default",
				gettingTight: "Getting tight",
				full: "Run out",
				plenty: "Plenty left",
				small: "Small, label beside",
				acrossTheRow: "Across the row",
			},
			slots: {
				default: "The label's words, when they are not given as `label`.",
			},
		},

		"logic-button": {
			name: "Logic button",
			description:
				"The AND or OR between two rules in a query builder: press it to say whether both of them have to match or just one.",
			props: {
				operator: {
					description: "How the rules around it are joined.",
				},
				label: {
					description: "What it says. Empty means the operator's own name, in the language the library is set to.",
				},
				readOnly: {
					description: "Says how the rules are joined without being the way to change it.",
				},
				disabled: {
					description: "Switched off: no pointer, no keyboard, no press.",
				},
			},
			presets: {
				default: "Default",
				or: "Any of them",
				readOnly: "Read only",
				disabled: "Disabled",
			},
			events: {
				change: "The operator was switched, and is now the other one.",
			},
		},

		menu: {
			name: "Menu",
			description:
				"The list of rows that opens out of a button, a picker or a field — things to do, or things to choose between. The list itself: opening and placing it belong to whatever holds it.",
			props: {
				label: {
					description: "What the menu as a whole is called, for a screen reader.",
				},
				size: {
					description: "Size of the rows and their words.",
				},
				role: {
					description:
						"What the menu is for: things to do, things to choose between, or a run of rows inside something that is already one of those.",
				},
				selection: {
					description: "How many rows can be chosen at once. None is a menu of actions, where nothing stays picked.",
				},
				roving: {
					description:
						"The arrow keys move focus from row to row. Off where focus belongs somewhere else, such as a combo box's field.",
				},
			},
			presets: {
				default: "Default",
				settings: "Settings you can tick",
				options: "Options to choose from",
				large: "Large",
			},
			slots: {
				default: "The rows: MenuItem, MenuSection and MenuDivider.",
			},
			events: {
				select: "A row was picked, with its value and its words.",
			},
			demo: {
				rename: "Rename",
				duplicate: "Duplicate",
				export: "Export",
				exportKinds: "PNG, JPG or PDF",
				delete: "Delete",
			},
		},

		loading: {
			name: "Loading",
			description:
				"A wait, drawn: the progress circle — or an icon of your own, turning — put where the wait is. In the line, in the middle of a panel, over a panel, or over the page.",
			props: {
				active: {
					description: "Something is being waited for. Bind it and the spinner comes and goes with it.",
				},
				placement: {
					description: "Where the spinner goes, and whether what is behind it is dimmed.",
				},
				size: {
					description: "Size of the spinner.",
				},
				label: {
					description: "What is being waited for. Read out even when the words are not drawn.",
				},
				showLabel: {
					description: "Draw the label under the spinner as well as reading it out.",
				},
				icon: {
					description: "A workflow icon to turn in place of the progress circle.",
				},
				delay: {
					description:
						"How long to wait before drawing anything, in milliseconds. A wait that ends sooner shows nothing at all.",
				},
				value: {
					description: "How far through it is, 0 to 100. Leave it empty for a wait of unknown length.",
				},
				current: {
					description: "Draw it in the color of the text around it, for a picture or a colored panel.",
				},
			},
			presets: {
				partWayThrough: "Part of the way through",
				unknownLength: "A wait of unknown length",
				default: "Default",
				inAPanel: "In a panel",
				overAPanel: "Over a panel",
				anIcon: "An icon of your own",
				delayed: "After a delay",
			},
			demo: { panel: "What the panel is for" },
		},

		"highlight-text": {
			name: "Highlight text",
			description:
				"A marker pen: words with a stripe of color behind them. The color is decoration, so nothing about it is read out.",
			props: {
				label: {
					description: "The words to mark.",
				},
				color: {
					description: "Which Spectrum color the marker is.",
				},
				ownColor: {
					description: "Any CSS color, which wins over the one above.",
				},
				treatment: {
					description: "A stripe across the words, the whole line filled, or a thick line under them.",
				},
				weight: {
					description: "How deep the stripe is, as a share of the line. 1 is the whole line.",
				},
			},
			presets: {
				default: "Default",
				underline: "Underline",
				full: "The whole line",
				thin: "A thin stripe",
				aColorOfYourOwn: "A color of your own",
			},
			demo: { fromTheSlot: "in the slot", fromTheStore: "from the store" },
			slots: {
				default: "The words to mark, when they are not given as `label`.",
			},
		},

		link: {
			name: "Link",
			description:
				"A word or two in running text that goes somewhere. A link into this app is handed to the router, so it opens without the page reloading; anything else is a plain anchor.",
			props: {
				label: {
					description: "The words that are the link.",
				},
				href: {
					description: "Where it goes.",
				},
				target: {
					description: "Which window it opens in. _blank opens a new tab, and the link is given rel=noopener.",
				},
				download: {
					description: "Save the file instead of opening it, under this name.",
				},
				variant: {
					description: "Blue, or the color of the text around it.",
				},
				treatment: {
					description: "White or black whatever the theme says, for a link on a picture.",
				},
				quiet: {
					description: "No underline until the pointer is on it. Not for a link inside a block of text.",
				},
				active: {
					description: "This is the page the person is on.",
				},
				disabled: {
					description: "Switched off: the right words, but not a tab stop and nothing happens on Enter.",
				},
			},
			presets: {
				default: "Default",
				inText: "In a block of text",
				quiet: "Quiet",
				external: "Another site",
				current: "The page you are on",
				disabled: "Disabled",
			},
			slots: {
				default: "The words, when they are not given as `label`.",
			},
		},

		"in-line-alert": {
			name: "In-line alert",
			description:
				"A boxed message in the page itself, where the thing it is about is — not over the page like a dialog, and not off in a corner like a toast.",
			props: {
				ownColor: {
					description: "A color of the page's own for the border and the icon, in place of the variant's.",
				},
				footerButtons: { description: "Put two buttons of your own under the words, in place of the dismiss button." },
				header: {
					description: "The line at the top, in bold.",
				},
				content: {
					description: "What it has to say.",
				},
				variant: {
					description:
						"What it is about: news, something that went well, something to watch, or something that went wrong.",
				},
				live: {
					description: "How a screen reader is told. Leave it at none for an alert that is on the page from the start.",
				},
				dismissible: {
					description: "Draw a button under the words that takes the alert off the page.",
				},
				dismissLabel: {
					description: "What that button is called.",
				},
				dismissed: {
					description: "The alert has been taken off the page and draws nothing.",
				},
			},
			presets: {
				ownColor: "A color of its own",
				buttonsOfYourOwn: "Buttons of your own",
				default: "Default",
				positive: "It went well",
				negative: "It went wrong",
				notice: "Worth knowing",
				dismissible: "Can be dismissed",
			},
			demo: { later: "Not now", plans: "See the plans" },
			slots: {
				default: "What it has to say, when it is not given as `content`.",
				header: "The line at the top, when it is not given as `header`.",
				footer: "Buttons of your own under the words, in place of the dismiss button.",
			},
			events: {
				dismiss: "The alert was taken off the page by its button.",
			},
		},

		"infield-button": {
			name: "Infield button",
			description:
				"The button joined to the end of a field: the chevron that opens a picker, the two halves of a stepper, the eye that shows a password.",
			props: {
				icon: {
					description: "Which workflow icon it draws.",
				},
				label: {
					description: "What it does, for a reader who cannot see the icon.",
				},
				position: {
					description:
						"Which edge of the field it is joined to — that edge is kept square. Top and bottom are the two halves of a stepper; standalone keeps all four corners rounded.",
				},
				size: {
					description: "Size of the button, to match the field it sits on.",
				},
				quiet: {
					description: "Drop the background and the join, leaving the icon on the field.",
				},
				controls: {
					description: "The id of the field it belongs to, for a screen reader.",
					placeholder: "the id of the input it sits on",
				},
				disabled: {
					description: "Switched off: no pointer, no keyboard, no press.",
				},
			},
			presets: {
				standalone: "On its own",
				onTheLeft: "On the left",
				default: "Default",
				stepperUp: "Half a stepper",
				quiet: "Quiet",
				large: "Large",
				disabled: "Disabled",
			},
			events: {
				click: "The button was pressed.",
			},
		},

		"illustrated-message": {
			name: "Illustrated message",
			description:
				"A drawing, a line saying what has happened, and a line saying what to do about it. For an empty list, a search with no hits, or a page that is not there.",
			props: {
				heading: {
					description: "The line that says what has happened.",
				},
				description: {
					description: "The line that says what to do about it.",
				},
				illustration: {
					description: "Which drawing to show. Pick none to put one of your own in the illustration slot.",
				},
				cta: {
					description: "Make room under the words for a button.",
				},
			},
			presets: {
				default: "Default",
				noResults: "Nothing found",
				error: "Gone",
				wordsOnly: "Words only",
			},
			slots: {
				default: "The line that says what to do about it, when it is not given as `description`.",
				illustration: "A drawing of your own, in place of the built-in ones.",
				heading: "The line that says what has happened, when it is not given as `heading`.",
				cta: "The button under the words. Needs `cta`.",
			},
		},

		"help-text": {
			name: "Help text",
			description: "The words under a field: what is expected of the person, or what went wrong with what they gave.",
			props: {
				label: {
					description: "What it says.",
				},
				variant: {
					description: "Grey for a hint, red for what went wrong.",
				},
				size: {
					description: "Size of the words, to match the field above them.",
				},
				icon: {
					description: "Draw the alert mark in front of the words. Only on the red one.",
				},
				disabled: {
					description: "Greyed out, for a field that is switched off.",
				},
			},
			presets: {
				default: "Default",
				error: "What went wrong",
				large: "Large",
				disabled: "Disabled",
			},
			slots: {
				default: "The words, when they are not given as `label`.",
			},
		},

		tour: {
			name: "Tour",
			description:
				"A guided walk around a page: a card that stops at one thing after another and says what each is for.",
			props: {
				steps: {
					description:
						"The stops: what each points at, as a CSS selector, and what it says there. A step with no target is shown in the middle of the window.",
				},
				index: { description: "Which step is showing, counted from 0." },
				open: { description: "The tour is running." },
				overlay: { description: "Dim the rest of the page and cut a hole around the thing being pointed at." },
				spotlightPadding: { description: "How far outside the target the hole reaches, in pixels." },
				dismissOnEscape: { description: "Escape ends the tour." },
				backLabel: { description: "What the button back a step is called." },
				nextLabel: { description: "What the button on a step is called." },
				doneLabel: { description: "What that button says on the last step." },
				skipLabel: { description: "What the button that leaves early is called." },
				skippable: { description: "Draw the button that leaves early." },
			},
			presets: {
				default: "Default",
				noOverlay: "Without the dim",
				wideSpotlight: "A wider hole",
				noSkip: "No way to skip",
			},
			slots: {
				default: "What the step says, when the step itself does not carry the words.",
			},
			events: {
				start: "The tour started.",
				step: "The tour moved to another step. The detail carries which, and what it points at.",
				end: "The tour finished or was left.",
			},
			demo: {
				start: "Show me around",
				filtersTitle: "Filters",
				filters: "Narrow a long list down to what you were looking for.",
				saveTitle: "Saving",
				save: "Keep a search you know you will want again.",
				shareTitle: "Sharing",
				share: "Send what you are looking at to somebody else.",
			},
		},
		"scroll-menu": {
			name: "Scroll menu",
			description: "A long page beside a menu of its sections, with the section you are reading marked.",
			props: {
				sections: {
					description:
						"The sections: a key, which is the id of the part of the page it names, and what to call it in the menu.",
				},
				current: { description: "Which section is marked, by key. Empty marks the first." },
				side: { description: "Which side of the content the menu is on. A narrow window puts it above either way." },
				menuWidth: { description: "How wide the menu column is." },
				label: { description: "What the menu is for, for a reader meeting it on its own." },
				offset: {
					description:
						"How far below the top of the content a section counts as the one being read. A page with a header of its own wants about that header's height.",
				},
			},
			presets: {
				default: "Default",
				end: "Menu on the other side",
				wide: "Wider menu",
			},
			slots: {
				default: "The content, in sections with ids that match the keys.",
			},
			events: {
				change: "The section being read changed. The detail carries its key.",
				select: "A section was chosen from the menu.",
			},
			demo: {
				section1: "Introduction",
				section2: "What you agree to",
				section3: "What we do with your data",
				section4: "Getting in touch",
			},
		},
		carousel: {
			name: "Carousel",
			description: "A strip of slides with one of them in view, moved by pressing, swiping or a timer.",
			props: {
				index: { description: "Which slide is in view, counted from 0." },
				count: { description: "How many slides there are. The carousel counts its own children." },
				perView: {
					description:
						"How many slides are in view at once. More than one makes it a shelf that scrolls a slide at a time.",
				},
				autoplay: {
					description:
						"Move on by itself. The timer stops while the pointer is over it, while the keyboard is in it, and while the tab is in the background — and never starts for a reader who has asked for less motion.",
				},
				interval: { description: "How long each slide is left up, in milliseconds." },
				motion: {
					description:
						"How the carousel moves when it moves itself. Stepping holds each slide still and then moves to the next; continuous never stops, drifting the strip past at a steady pace, the way a row of logos does.",
				},
				speed: {
					description:
						"How long one slide's worth of movement takes. 0 leaves a step to the browser's own smooth scrolling; any other number is how long the move takes, so a bigger number is slower.",
				},
				loop: { description: "Going past the end comes back to the beginning." },
				arrows: { description: "The chevrons either side." },
				dots: { description: "The row of dots underneath." },
				label: { description: "What the carousel is for, for a reader meeting it on its own." },
				previousLabel: { description: "What the chevron back is called." },
				nextLabel: { description: "What the chevron on is called." },
			},
			presets: {
				default: "Default",
				shelf: "Three at a time",
				autoplay: "Moving by itself",
				drifting: "Drifting past",
				slowStep: "A slower step",
				bare: "Without chevrons",
			},
			slots: {
				default: "The slides.",
			},
			events: {
				change: "A different slide came into view, by press, swipe or timer. The detail carries which.",
			},
			demo: {
				slide: "slide",
			},
		},
		calendar: {
			name: "Calendar",
			description: "A month of days to pick from: one day, a stretch of them, or multiple separate ones.",
			props: {
				value: { description: "The day picked, or the near end of a range, as YYYY-MM-DD." },
				end: { description: "The far end of a range." },
				range: { description: "Pick a stretch of days: the first press starts it, the second closes it." },
				multiple: { description: "Pick multiple separate days; pressing one that is picked takes it back out." },
				month: { description: "Which month is on show. Empty follows the day picked, or today." },
				values: { description: "Every day picked, when multiple can be." },
				disabledDays: {
					description:
						"Days inside the bounds that still cannot be picked — the ones already booked, the days a shop is shut.",
				},
				cursor: { description: "The day the keyboard is on inside the grid." },
				hovered: { description: "The day the pointer is over, while a range is waiting for its far end." },
				pickingEnd: {
					description: "Whether the next press sets the far end of the range rather than starting a new one.",
				},
				today: { description: "Which day is drawn as today. Empty reads the clock." },
				min: { description: "The earliest day that can be picked." },
				max: { description: "The latest day that can be picked." },
				locale: {
					description:
						"The language the month and the weekdays are written in, and which day the week starts on. Empty is the reader's own.",
				},
				size: { description: "Size of the grid and its text." },
				label: { description: "What the calendar is for, for a reader meeting the grid on its own." },
				years: { description: "A second pair of chevrons that steps a year at a time." },
				buttons: { description: "The row of buttons under the grid." },
				todayLabel: { description: "What the button that goes back to today is called." },
				clearLabel: { description: "What the button that takes the selection back out is called." },
				selectionLabel: { description: "What the button that goes back to the picked day is called." },
				disabled: { description: "The calendar is read, not answered." },
				readOnly: { description: "The days shown cannot be changed, but the calendar is not dimmed." },
			},
			presets: {
				default: "Default",
				range: "A stretch of days",
				multiple: "Multiple days",
				bounded: "Bounded",
				withButtons: "With the buttons",
				disabled: "Disabled",
			},
			events: {
				change:
					"A day was picked, or the selection was taken back out. The detail carries the day, the far end, and every day picked.",
				month: "A different month was put on show.",
			},
		},
		tabs: {
			name: "Tabs",
			description: "A strip of names for the panels of one thing, with one of them open and a line under it.",
			props: {
				selected: { description: "Which tab is open, by its key. Empty opens the first one that can be opened." },
				orientation: {
					description:
						"Which way the strip runs, and which side the line sits on. Overflow puts the tabs in a picker, for a narrow space.",
				},
				size: { description: "Size of the names in the strip." },
				quiet: { description: "No background and no divider, for tabs inside something that already has edges." },
				compact: { description: "Tighter, for a strip in a panel or a toolbar." },
				emphasized: {
					description: "The accent color on the line and the open tab, for the main navigation of a page.",
				},
				label: { description: "What the strip is for, for a reader meeting it on its own." },
				followFocus: {
					description:
						"Arrowing onto a tab opens it. Off, moving focus only moves focus, which is what you want when a panel costs something to open.",
				},
			},
			presets: {
				overflow: "Overflow",
				default: "Default",
				emphasized: "Emphasized",
				quiet: "Quiet",
				vertical: "Down the side",
				compact: "Compact",
			},
			slots: {
				default: "The tabs.",
			},
			events: {
				change: "A different tab was opened. The detail carries its key.",
			},
			demo: {
				overview: "Overview",
				usage: "Usage",
				billing: "Billing",
			},
		},
		drawer: {
			name: "Drawer",
			description:
				"A panel that slides in from an edge of the window, for the settings or the details that belong beside the page rather than over it.",
			props: {
				open: { description: "The drawer is showing." },
				side: { description: "Which edge it slides in from. Start and end follow the reading direction." },
				size: { description: "How far it reaches in from its edge." },
				heading: { description: "The line at the top, which names what is in it." },
				content: { description: "What the drawer says." },
				dismissable: { description: "Adds the close cross, and lets a press outside the drawer shut it." },
				modal: { description: "Dims the page and holds the keyboard inside the drawer until it is shut." },
				dismissOnEscape: { description: "Escape shuts the drawer." },
				label: { description: "What the drawer is for, for a reader who cannot see the heading." },
				closeLabel: { description: "What the close cross is called." },
			},
			presets: { default: "Default", start: "From the start edge", bottom: "From the bottom", large: "Large" },
			slots: {
				default: "What the drawer holds.",
				footer: "The line at the bottom, for the buttons.",
			},
			events: {
				close: "The drawer shut. The detail says what shut it.",
			},
			demo: {
				open: "Show the drawer",
				done: "Done",
			},
		},
		"field-group": {
			name: "Field group",
			description:
				"The set of fields that answer one question, with a name over them and the words underneath that say what is expected, or what went wrong.",
			props: {
				label: { description: "What the whole set is for." },
				size: { description: "Size of the label and the words underneath." },
				horizontal: { description: "The fields side by side rather than stacked." },
				sideLabel: { description: "The name beside the fields rather than above them." },
				helpText: { description: "The words under the set, which say what is expected of it." },
				errorText: { description: "The words under the set while it is wrong, in place of the help." },
				validation: { description: "Whether what the set holds has been checked, and how it came out." },
				required: { description: "Marks the set as one that has to be answered." },
				disabled: { description: "The whole set is out of use." },
			},
			presets: {
				default: "Default",
				horizontal: "Side by side",
				sideLabel: "Name beside the fields",
				invalid: "Invalid",
				required: "Required",
			},
			slots: {
				default: "The fields in the set.",
			},
			demo: { email: "By email", text: "By text message" },
		},
		"drop-zone": {
			name: "Drop zone",
			description:
				"The dashed area a file is dragged onto, with a link behind it for everyone who would rather pick one.",
			props: {
				illustration: {
					description: "Which drawing sits above the words. Pick none to put one of your own in the illustration slot.",
				},
				heading: { description: "The line in the middle, which says what can be dropped." },
				description: { description: "The line under it, where the link to pick a file sits." },
				accept: { description: "Which files the picker offers, as the file input takes it." },
				multiple: { description: "More than one file can be dropped or picked." },
				disabled: { description: "The zone takes nothing and is skipped by the keyboard." },
				dragged: { description: "Something is over the zone. The tag sets this as a drag arrives and leaves." },
				files: {
					description: "The files the zone is holding. A page can set this to start it off with files already in.",
				},
				maxFiles: { description: "How many files it will hold at once, when it takes multiple. 0 is no limit." },
				demo: { description: "Which files this demo puts in the zone. The zone itself holds whatever was dropped." },
				preview: {
					description:
						"A picture to show in place of the message: a photo that has just been dropped, or one the page already has.",
				},
				previewLabel: {
					description:
						"What a reader who cannot see the picture is told it is. Empty, the picture is decorative and the file's name speaks for it.",
				},
				clearable: { description: "Draws a button for taking the dropped file back out again." },
				clearLabel: { description: "What that button is called, for a reader who cannot see it." },
				moreLabel: { description: "What the link for adding more files is called, on a zone that takes multiple." },
				refusedCount: { description: "How many of the last drop were turned away for not matching the allowed types." },
				refusedText: { description: "What the zone says when something was dropped that it does not take." },
				refusedFull: { description: "What was turned away was turned away only because the zone is full." },
				fullText: { description: "What it says when the zone is full, rather than that the file is the wrong kind." },
			},
			presets: {
				default: "Default",
				dragged: "While a file is over it",
				images: "Pictures only",
				disabled: "Disabled",
				picture: "A photo dropped on it",
				filled: "Files taken",
				gallery: "Multiple pictures",
				mixed: "Pictures and documents",
				refused: "Something it does not take",
			},
			slots: {
				default: "The words on the link that picks a file.",
				illustration: "The picture above the words.",
			},
			events: {
				change: "Files arrived, by drop or by picking. The detail carries them, how many, and the first one's name.",
				refuse: "Files were dropped that the allowed types do not cover. The detail carries them and how many.",
				clear: "The dropped file was taken back out.",
			},
		},
		"data-picker": {
			name: "Data select",
			description:
				"A combo box with a list already in it — countries, US states, time zones — narrowed and ordered by its own props rather than by writing the options out.",
			props: {
				kind: { description: "Which list the rows come from." },
				only: { description: 'Keep only these, by value: "US,CA,MX". Empty means all of them.' },
				except: { description: "Drop these, by value. Applied after `only`, so it always wins." },
				first: { description: "Pin these to the top, in the order given, above any heading." },
				sections: { description: "Draw the list's own headings, where it has them." },
				locale: { description: "What language to name things in. Empty means the page's own." },
			},
			presets: {
				default: "Every country",
				pinned: "With the usual ones first",
				narrowed: "A few countries only",
				states: "States, grouped",
				zones: "Time zones, grouped",
				multiple: "More than one country",
			},
			events: {
				input: "While the field is being typed in.",
				change: "Once a row has been picked.",
			},
		},
		dialog: {
			name: "Dialog",
			description:
				"A window over the page that waits for an answer: a confirmation, a form, a warning the reader has to see before anything else.",
			props: {
				open: { description: "The dialog is showing." },
				size: { description: "How wide the dialog is, up to filling the window." },
				heading: { description: "The line at the top, which names what is being asked." },
				header: { description: "A second line beside the heading, for a step count or a date." },
				content: { description: "What the dialog says." },
				footer: { description: "The line at the bottom, beside the buttons." },
				dismissable: { description: "Adds the close cross, and lets a press outside the dialog shut it." },
				divider: { description: "Draws the rule under the heading." },
				modal: { description: "Dims the page and holds the keyboard inside the dialog until it is answered." },
				dismissOnEscape: { description: "Escape shuts the dialog." },
				label: { description: "What the dialog is for, for a reader who cannot see the heading." },
				closeLabel: { description: "What the close cross is called." },
			},
			presets: {
				default: "Default",
				dismissable: "With a close cross",
				small: "Small",
				takeover: "Filling the window",
			},
			slots: {
				default: "What the dialog says.",
				hero: "A picture across the top, above the heading.",
				buttons: "The buttons at the bottom right.",
			},
			events: {
				close: "The dialog shut. The detail says what shut it.",
			},
			demo: {
				open: "Show the dialog",
				cancel: "Cancel",
				confirm: "Confirm",
			},
		},
		"font-field": {
			name: "Font field",
			description:
				"A typeface, set either whole or one part at a time. Family, weight, size, style and line height only make sense together, so by default all five are drawn with a line of sample text under them; a `facet` narrows the field to one part for a row that has only one to give.",
			props: {
				clearable: { description: "Offers a row at the top of each part's list that empties it." },
				family: {
					description:
						"The font family, exactly as typed or picked — a stack, or `var(--spectrum-serif-font-family-stack)`.",
				},
				weight: {
					description:
						"The font weight, kept as written. A name rather than a number is what a themed page usually holds.",
				},
				fontSize: { description: "The font size. Held as `fontSize` because `size` is the control's own size." },
				fontStyle: {
					description: "The font style. Held as `fontStyle` because `style` is the element's inline style.",
				},
				lineHeight: { description: "The line height, a number or a length." },
				facet: { description: "Which single part the field is. Empty draws all five." },
				label: { description: "The words above the field, or above the five rows." },
				sample: { description: "The words drawn in whatever the field currently holds." },
				showSample: { description: "Draw the sample line under the rows." },
				variables: {
					description:
						"Also offer the variables the page itself declares, narrowed to the ones that can work for the part being set. This is how Spectrum's type ramp is reached.",
				},
				letterSpacing: {
					description: "The space between letters, kept as typed. A length or `normal`.",
				},
				wordSpacing: {
					description: "The space between words, kept as typed.",
				},
				textTransform: {
					description: "Capitalisation: `uppercase`, `lowercase`, `capitalize`, or none.",
				},
				textDecoration: {
					description: "The line through, under or over the text.",
				},
				textAlign: {
					description: "How the lines sit in the space they are given.",
				},
				verticalAlign: {
					description:
						"Where the text sits against the line's baseline. This moves the baseline, which `Superscript` does not.",
				},
				variantPosition: {
					description:
						"Asks the font for its own superscript or subscript glyphs. A font without them is left as it is, so this can look like it does nothing.",
				},
				variantCaps: {
					description: "Small caps and the rest of the case variants the font carries.",
				},
				variantNumeric: {
					description:
						"Which figures the font uses — `tabular-nums` for a column of numbers that lines up, `oldstyle-nums` for text.",
				},
				fontFeatures: {
					description: "OpenType features by tag, as CSS takes them: `'tnum' 1`.",
				},
				extras: {
					description: "Draw the last button of the group, which opens the rest of typography.",
				},
				keywords: {
					description:
						"Offer the plain CSS keywords each part takes — `bold`, `oblique`, `sans-serif` — beside the tokens. Spectrum's scales do not cover any of these properties.",
				},
				size: { description: "Size of the fields and their controls." },
				quiet: { description: "Drops the border until the field is used." },
				sideLabel: { description: "The labels beside the fields rather than above them." },
				fullWidth: { description: "The field fills what contains it." },
				validation: { description: "Valid, invalid, or neither." },
				helpText: { description: "A line under the field." },
				errorText: { description: "Replaces the help text while the field is invalid." },
				required: { description: "The form will not send without it." },
				readOnly: { description: "Shown and read out, but not to be changed." },
				disabled: { description: "The field cannot be used." },
				name: { description: "The name a form would send the parts under; each row adds its own." },
				resolved: {
					description: "What each part comes out as here, as `facet=value` pairs. Written by the component.",
				},
				query: {
					description:
						"What has been typed into the open list's box, which narrows the rows under it. Written by the component.",
				},
				openFacet: { description: "Which part's list is up, if any." },
			},
			presets: {
				default: "Default",
				aSerifBody: "A serif body",
				oneFacet: "One part only",
				plainValues: "Plain values",
				pageVariables: "The page's own variables",
				disabled: "Disabled",
			},
			events: {
				change: "A part changed.",
				input: "A part is being typed.",
				open: "A list went up or came down.",
			},
		},
		"floating-action-button": {
			name: "Floating action button",
			description:
				"The round button that sits over a page, for the one thing it is mostly there to do: write a message, add a record, start a call.",
			props: {
				variant: { description: "How loud the button is." },
				icon: { description: "Which icon it carries." },
				label: { description: "What the button does, for a reader who cannot see the icon." },
				disabled: { description: "The button cannot be pressed and is skipped by the keyboard." },
				size: { description: "Size of the button and the icon in it." },
			},
			presets: {
				default: "Default",
				secondary: "Secondary",
				disabled: "Disabled",
				danger: "Danger",
				light: "Over a picture",
				large: "Large",
				small: "Small",
			},
			events: {
				click: "The button was pressed.",
			},
		},
		"drop-indicator": {
			name: "Drop indicator",
			description: "The line that shows where a dragged thing would land, between two rows or between two columns.",
			props: {
				vertical: { description: "Stands vertical, for a drop between two columns." },
				label: {
					description:
						"What the line means, for a reader who cannot see it. With no label it is hidden from them, because a line between two rows says nothing out loud.",
				},
			},
			presets: { default: "Default", vertical: "Vertical", labelled: "Named for a screen reader" },
		},
		divider: {
			name: "Divider",
			description:
				"The rule that separates one part of a page from the next, with words in the middle if it needs them.",
			props: {
				size: { description: "How heavy the rule is." },
				vertical: { description: "Stands vertical, between two things side by side." },
				static: {
					description: "Holds its color over a picture or a block of color, where the page's own would be lost.",
				},
				label: {
					description:
						"Words in the middle of the rule. Without them the rule is hidden from a screen reader, since a line is not something to read out.",
				},
			},
			presets: {
				default: "Default",
				large: "Large",
				small: "Small",
				labelled: "With words in the middle",
				vertical: "Vertical",
			},
		},
		"date-picker": {
			name: "Date picker",
			description:
				"A field with a calendar under it, for one day or for a range. Days go in and come out as plain dates, with no time and no zone to lose.",
			props: {
				withTime: {
					description:
						"Asks for a time of day as well as the day, in a time field under the calendar. The field then shows both.",
				},
				time: { description: "The time of day, as HH:MM on a 24-hour clock. Shown the reader's own way." },
				endTime: { description: "The time at the far end of a range, as HH:MM." },
				required: {
					description:
						"A day has to be picked. The label gets Spectrum's asterisk, and the field is read out as required.",
				},
				value: { placeholder: "2027-03-10", description: "The day that has been picked." },
				end: { placeholder: "2027-03-17", description: "The far end, when a range is being picked." },
				range: { description: "Pick two days rather than one." },
				month: { description: "Which month the calendar is showing." },
				cursor: { description: "The day the arrow keys are on." },
				today: { description: "Which day is today. The tag sets it when it is mounted." },
				min: { placeholder: "2027-01-01", description: "The earliest day that can be picked." },
				max: { placeholder: "2027-12-31", description: "The latest day that can be picked." },
				locale: {
					placeholder: "de-AT",
					description: "The language the month, the weekdays and the field are written in. Empty is the reader's own.",
				},
				label: { placeholder: "Starts", description: "What the field is for." },
				placeholder: { placeholder: "Pick a day", description: "What the empty field says." },
				size: { description: "Size of the field." },
				quiet: { description: "Drops the field's box down to one line under it." },
				disabled: { description: "The field cannot be used and is skipped by the keyboard." },
				readOnly: { description: "The day can be read, but not changed." },
				open: { description: "The calendar is open." },
				validation: { description: "Whether what the field holds has been checked, and how it came out." },
				fullWidth: { description: "Fill the column the field is in, rather than its own width." },
				pickingEnd: { description: "Whether the next day picked is the far end of the range rather than its start." },
				hovered: {
					description:
						"The day the reader is over while a range waits for its far end, which previews the stretch a press would take.",
				},
				disabledDays: { description: "Days inside the bounds that still cannot be picked — the ones already booked." },
				multiple: { description: "Not for a field: picking multiple separate days is what the Calendar is for." },
				values: { description: "Every day picked, which only a calendar picking multiple uses." },
				helpText: {
					description: "The words underneath, for what the label cannot say on its own.",
				},
				errorText: {
					description: "What to say there instead while it is invalid.",
				},
			},
			presets: {
				dateTime: "Days and times",
				required: "Required",
				default: "Default",
				range: "A range",
				bounded: "Inside one month",
				german: "In German",
				quiet: "Quiet",
				invalid: "Invalid",
			},
			events: {
				change:
					"A day was picked. The detail carries the day and, on a range, its far end. With a time, the detail carries the times too, and the time fields send it as well.",
				open: "The calendar opened or shut.",
			},
		},
		"combo-box": {
			name: "Combo box",
			description:
				"A text field with a list under it, for picking one of many when typing the first letters is quicker than scrolling.",
			props: {
				name: { description: "The form field name, so a plain form submit carries the value." },
				autoComplete: { description: "The autofill token, so the browser can fill a saved value in." },
				sideLabel: { description: "The label beside the field rather than above it." },
				options: {
					placeholder: "gb=United Kingdom, fr=France, de=Germany!",
					description:
						"The rows, separated by commas or one to a line. A row can carry a value of its own, and ends in ! when it cannot be picked.",
				},
				value: { description: "The value that has been picked." },
				text: { description: "What is in the field, which is not what has been picked until it is." },
				label: { placeholder: "Country", description: "What the field is for." },
				placeholder: { placeholder: "Type to search", description: "What the empty field says." },
				filter: { description: "How the list narrows as the field is typed in." },
				size: { description: "Size of the field." },
				quiet: { description: "Drops the field's box down to one line under it." },
				loading: { description: "Shows that the rows are on their way." },
				disabled: { description: "The field cannot be used and is skipped by the keyboard." },
				readOnly: { description: "The field can be read and copied, but not changed." },
				open: { description: "The list is open." },
				active: { description: "Which row the arrow keys are on." },
				validation: { description: "Whether what the field holds has been checked, and how it came out." },
				fullWidth: { description: "Fill the column the field is in, rather than its own width." },
				multiple: {
					description:
						"Pick more than one. The list stays open as rows are ticked, and the field says how many are picked.",
				},
				values: { placeholder: "fr,jp", description: "Everything picked, as a comma-separated list of values." },
				selectedWord: { description: 'The word after the count once multiple rows are picked ("3 selected").' },
				helpText: {
					description: "The words underneath, for what the label cannot say on its own.",
				},
				errorText: {
					description: "What to say there instead while it is invalid.",
				},
			},
			presets: {
				sideLabel: "Label beside it",
				default: "Default",
				starts: "Matching the start",
				quiet: "Quiet",
				loading: "Loading",
				invalid: "Wrong",
				valid: "Valid",
				multiple: "Multiple",
			},
			events: {
				input: "The field was typed in. The detail carries the text.",
				change: "A row was picked. The detail carries the value, its label and the text.",
				open: "The list opened or shut.",
			},
		},
		dial: {
			name: "Dial",
			description:
				"A knob that turns through three quarters of a circle, for a value a page wants in little room: a volume, a mix, a speed.",
			props: {
				value: { description: "Where the dial is turned to." },
				min: { description: "The value at the dial's low end." },
				max: { description: "The value at its high end." },
				step: { description: "How far one step moves it. Zero lets it turn smoothly." },
				label: { placeholder: "Volume", description: "What the dial is for." },
				showValue: { description: "Show the number beside the label." },
				size: { description: "Size of the dial." },
				disabled: { description: "The dial cannot be turned and is skipped by the keyboard." },
				validation: { description: "Whether what the field holds has been checked, and how it came out." },
				helpText: {
					description: "The words underneath, for what the label cannot say on its own.",
				},
				errorText: {
					description: "What to say there instead while it is invalid.",
				},
			},
			presets: {
				default: "Default",
				withValue: "With its value",
				steps: "In steps of five",
				small: "Small",
				disabled: "Disabled",
				invalid: "Invalid",
			},
			events: {
				input: "The dial is being turned. The detail carries the value, its fraction and the two ends.",
				change: "The dial was let go. The detail is the same as the input's.",
			},
		},
		"device-mockup": {
			name: "Device mockup",
			description:
				"A screenshot in a device: a browser window, a phone, or the two together, for showing a piece of work on a page about it.",
			props: {
				kind: { description: "Which device the screen is shown in." },
				screen: { placeholder: "/images/screen.svg", description: "The picture inside the browser window." },
				phoneScreen: { placeholder: "/images/screen-small.svg", description: "The picture inside the phone." },
				url: { placeholder: "simba.dev", description: "What the browser's address bar reads." },
				alt: {
					description:
						"What a screen reader is told the pictures show. Without it they are decoration and are passed over.",
				},
				shadow: { description: "Lift the devices off the page with a shadow." },
				wide: { description: "A wider browser window, for a screenshot that needs the room." },
			},
			presets: {
				default: "Default",
				phone: "Phone",
				both: "Both",
				flat: "No shadow",
			},
			demo: { page: "Your page here", app: "Your app here" },
			slots: {
				browser: "What the browser window shows, in place of a picture.",
				phone: "What the phone shows, in place of a picture.",
			},
		},
		"cycle-button": {
			name: "Cycle button",
			description:
				"A button that steps through a short list of states, one press at a time: play then pause, grid then list, on then off.",
			props: {
				states: { placeholder: "play,pause", description: "The states it steps through, separated by commas." },
				icons: { placeholder: "Play,Pause", description: "The icon for each state, in the same order." },
				labels: {
					placeholder: "Play,Pause",
					description: "What each state is called. Without them, the states' own names are used.",
				},
				index: { description: "Which state it is in now." },
				size: { description: "Size of the button." },
				quiet: { description: "Drops the background until the button is hovered. On by default." },
				emphasized: { description: "Draws it in the accent color rather than in grey." },
				hideLabel: { description: "Show the icon alone, with the state's name left for screen readers." },
				disabled: { description: "The button cannot be pressed and is skipped by the keyboard." },
				indeterminate: {
					description:
						"Neither state: the dash a button wears when what it switches is half on. The next press settles it.",
				},
				variant: {
					description:
						"Colored reads the states as an opinion: green in the first, red in the last, yellow while half on. A quiet button wears it on the icon and label.",
				},
			},
			presets: {
				default: "Default",
				play: "Play and pause",
				views: "Three views",
				emphasized: "Emphasized",
				colored: "Colored by state",
				coloredQuiet: "Colored, quiet, with labels",
				mixed: "Half on",
			},
			events: {
				change: "The button moved on. The detail carries the new state, its index and its label.",
			},
		},
		countdown: {
			name: "Countdown",
			description:
				"How long until a moment, counted down a unit at a time: the days to a launch, the minutes to a kick-off, or how long ago something was.",
			props: {
				to: { placeholder: "2027-01-01T00:00:00Z", description: "The moment it counts to, as a date and time." },
				units: {
					placeholder: "days,hours,minutes,seconds",
					description:
						"Which units are shown, separated by commas. What is left over above the largest one is rolled into it.",
				},
				now: { description: "The clock. The tag writes the time here on every tick." },
				interval: { description: "How often it ticks, in milliseconds." },
				countUp: { description: "Past the moment, carry on counting into how long ago it was." },
				agoWord: { description: 'The word drawn after the numbers once the moment has gone ("3 days ago").' },
				pad: { description: "Pad every number to two digits." },
				labels: { description: "Show each number's unit under it." },
				locale: {
					placeholder: "de-AT",
					description: "The language the unit names are written in. Empty is the reader's own.",
				},
				running: { description: "The clock is ticking. Turn it off to hold the numbers where they are." },
			},
			presets: {
				default: "Default",
				short: "Hours, minutes, seconds",
				long: "Years and months",
				bare: "Numbers only",
			},
			events: {
				finish: "The moment arrived. The detail carries the moment it was counting to.",
			},
		},
		counter: {
			name: "Counter",
			description:
				"A number that counts up to its value instead of appearing at it, for the figures on a dashboard or the one number a page is built around.",
			props: {
				value: { description: "The number it counts to. Setting it again counts from wherever the number has got to." },
				from: { description: "The number it starts from, and goes back to when the count is started again." },
				shown: { description: "Where the count has got to. The tag writes it on every frame." },
				duration: { description: "How long the count takes, in milliseconds. Zero puts the number straight there." },
				decimals: { description: "How many digits after the point, counted and shown." },
				format: { description: "How the number is written: plainly, as money, as a percentage, or shortened." },
				currency: { description: "Which currency, as its three-letter code, when the number is money." },
				locale: {
					placeholder: "de-AT",
					description: "The language the number is written in. Empty is the reader's own.",
				},
				prefix: { description: "Put before the number." },
				suffix: { description: "Put after the number." },
				counting: { description: "Set by the counter while it is counting." },
			},
			presets: {
				default: "Default",
				money: "Money",
				compact: "Shortened",
				slow: "Slow, with words",
			},
			events: {
				complete: "The count reached its value. The detail carries the value.",
			},
		},
		"color-wheel": {
			name: "Color wheel",
			description:
				"The ring that picks a hue, with room in the middle for a color area to pick the rest. The two together are a whole color picker.",
			props: {
				color: {
					description:
						"The color, both ways: set it and the control moves there; move the control and it is rewritten.",
				},
				hue: { description: "Where the handle sits on the ring, 0 to 360." },
				size: { description: "How wide the whole wheel is drawn, as CSS writes it." },
				thickness: { description: "How thick the ring is. What is left in the middle is for a color area." },
				disabled: { description: "The ring cannot be dragged and is skipped by the keyboard." },
				withArea: {
					description:
						"Puts a color area in the hole in the middle. A control for this demo, not a prop of the wheel: an app nests one itself.",
				},
				colorSpace: {
					description: "Which space the ring is drawn in. Either perceptual space holds its hues at one lightness.",
				},
				format: { description: "How the picked color is written when it leaves: hex, rgb(), hsl() or oklch()." },
				validation: { description: "Whether what the field holds has been checked, and how it came out." },
				helpText: {
					description: "The words underneath, for what the label cannot say on its own.",
				},
				errorText: {
					description: "What to say there instead while it is invalid.",
				},
			},
			presets: {
				default: "Default",
				withArea: "With a color area",
				oklch: "OKLCH",
				okhsv: "OKHSV",
				thick: "A thicker ring",
				disabled: "Disabled",
			},
			slots: { default: "What sits in the hole in the middle, usually a color area." },
		},
		"color-slider": {
			name: "Color slider",
			description:
				"One part of a color along a track: the hue a color area is drawn in, or how much color, how light, or how opaque it is.",
			props: {
				channel: { description: "Which part of the color the track runs through." },
				color: {
					description:
						"The color, both ways: set it and the control moves there; move the control and it is rewritten.",
				},
				hue: { description: "The hue the other channels are held at while this one runs. The hue track ignores it." },
				vertical: { description: "A column rather than a row, as a slider sits beside a color area." },
				length: { description: "How long the track is drawn, as CSS writes it." },
				disabled: { description: "The track cannot be dragged and is skipped by the keyboard." },
				x: { description: "The first axis the color is held at: saturation in HSV, chroma in OKLCH." },
				y: { description: "The second axis: brightness in HSV, lightness in OKLCH." },
				alpha: { description: "How opaque the color is. The alpha track runs this one from clear to solid." },
				colorSpace: {
					description:
						"Which space the track works in. Either perceptual space keeps one row at one perceived lightness; OKHSV stays inside the gamut.",
				},
				format: { description: "How the picked color is written when it leaves: hex, rgb(), hsl() or oklch()." },
				colors: {
					placeholder: "#fee8d2, #cfa87a, #658bb2",
					description:
						"A track of the page's own colors instead of one of a color's own axes: CSS colors separated by commas, run through in order.",
				},
				position: {
					description:
						"Where the handle sits along a custom range, 0 to 1. The channels keep their own position in the color itself.",
				},
				validation: { description: "Whether what the field holds has been checked, and how it came out." },
				fullWidth: { description: "Fill the column the field is in, rather than its own width." },
				helpText: {
					description: "The words underneath, for what the label cannot say on its own.",
				},
				errorText: {
					description: "What to say there instead while it is invalid.",
				},
			},
			presets: {
				default: "Hue",
				saturation: "How much color",
				alpha: "How opaque",
				oklch: "OKLCH lightness",
				okhsv: "OKHSV",
				vertical: "Vertical",
				disabled: "Disabled",
				range: "A range of its own",
				rangeOklch: "A range, mixed in OKLCH",
			},
		},
		"color-area": {
			name: "Color area",
			description:
				"The square that picks how much color there is and how light it is, with the hue coming from a slider or a wheel beside it.",
			props: {
				color: {
					description:
						"The color, both ways: set it and the control moves there; move the control and it is rewritten.",
				},
				hue: { description: "The hue the square is drawn in, 0 to 360. A slider or a wheel sets it." },
				size: { description: "How wide and tall the square is drawn, as CSS writes it." },
				disabled: { description: "The square cannot be dragged and is skipped by the keyboard." },
				x: { description: "Across the square: how much color. Saturation in HSV, chroma in OKLCH." },
				y: { description: "Up the square: how light. Value in HSV, lightness in OKLCH." },
				alpha: { description: "How opaque the picked color is. It shows through the handle's chequerboard." },
				colorSpace: {
					description:
						"Which space the square works in. OKLCH keeps one row at one perceived lightness; OKHSV does too and has no out-of-gamut corner.",
				},
				format: { description: "How the picked color is written when it leaves: hex, rgb(), hsl() or oklch()." },
				mode: {
					description:
						"Which two things the square picks. The rainbow modes run every hue across it, so it picks a hue without a wheel beside it.",
				},
				validation: { description: "Whether what the field holds has been checked, and how it came out." },
				helpText: {
					description: "The words underneath, for what the label cannot say on its own.",
				},
				errorText: {
					description: "What to say there instead while it is invalid.",
				},
			},
			presets: {
				default: "Default",
				oklch: "OKLCH",
				okhsv: "OKHSV",
				muted: "A muted color",
				disabled: "Disabled",
				rainbow: "Rainbow",
				rainbowSaturation: "Rainbow by strength",
				rainbowOklch: "Rainbow in OKLCH",
			},
		},
		"color-loupe": {
			name: "Color loupe",
			description:
				"The bubble that rises above a dragged handle to show the color under a finger, which would otherwise be covering the very thing being picked.",
			props: {
				color: { description: "The color the bubble is filled with." },
				open: { description: "The bubble is up. The color components raise it while a drag is in progress." },
				disabled: { description: "The control it belongs to cannot be used." },
				flipped: {
					description:
						"Turned over, hanging below the handle. A loupe near the top of the window would be drawn off the edge otherwise.",
				},
			},
			presets: { default: "Up", closed: "Down", flipped: "Turned over" },
		},
		"color-handle": {
			name: "Color handle",
			description:
				"The ring that marks the picked color on an area, a slider or a wheel. The color components place their own, so there is rarely a reason to write one.",
			props: {
				color: { description: "The color inside the ring: whatever the handle is sitting on." },
				focused: { description: "The control it belongs to has the keyboard's attention." },
				disabled: { description: "The control it belongs to cannot be used." },
			},
			presets: { default: "Default", focused: "Focused", translucent: "Part transparent", disabled: "Disabled" },
		},
		"coach-mark": {
			name: "Coach mark",
			description:
				"The card a product tour stops at: a heading, a picture, a few words about one thing on the page, and the buttons that move the tour along.",
			props: {
				title: { description: "The heading: the one thing this stop of the tour is about." },
				step: { description: "Which stop this is. Shown only alongside the total." },
				steps: { description: "How many stops the tour has. Shown only alongside the current one." },
				image: { description: "A picture or short video above the words, as a URL." },
				imageAlt: { description: "What the picture shows, for anyone who cannot see it." },
				mobile: {
					description: "Narrow layout: the buttons stretch and the menu moves, as Spectrum draws it on a phone.",
				},
				open: {
					description: "Whether the card is up. A tour stop appears when the tour reaches it and goes away again.",
				},
			},
			presets: { default: "Default", withImage: "With a picture", alone: "On its own", mobile: "Narrow", shut: "Shut" },
			slots: {
				menu: "A menu beside the heading, to leave or skip the tour.",
				footer: "The buttons that move the tour along.",
				default: "What this stop of the tour says.",
			},
			demo: {
				body: "Narrow a long list down to what you were looking for.",
				previous: "Previous",
				next: "Next",
				show: "Show the tip",
				hide: "Hide the tip",
			},
		},
		clickout: {
			name: "Clickout",
			description: "Tells a page when a press landed outside what it wraps — the piece every dismissable thing needs.",
			props: {
				enabled: { description: "Stop watching without taking the wrapper out of the page." },
				on: { description: "Which press it answers: as one begins, or once it is released." },
				includeBlur: { description: "Also count a press in another frame or a tab change as a press outside." },
			},
			presets: { default: "Default", onClick: "On click", withBlur: "With blur", off: "Off" },
			slots: { default: "Whatever the presses are measured against." },
			demo: {
				panel: "Press outside me",
				inside: "Last press: inside",
				outside: "Last press: outside",
				waiting: "No press yet",
				off: "Not watching",
			},
		},
		"card-container": {
			name: "Card container",
			description:
				"The grid a set of cards sits in. It fits as many across as the room allows and never draws one too narrow.",
			props: {
				gap: { description: "How much air between the cards." },
				minCardWidth: { description: "The narrowest a card may be drawn before the grid drops a column." },
				scrolls: { description: "One row that scrolls sideways, rather than a grid that wraps." },
				padded: { description: "Room around the whole set, the same size as the gap." },
				label: { description: "What the set is, read out before it." },
			},
			presets: { default: "Default", wide: "Wide cards", scrolls: "Scrolling row", padded: "Padded" },
			slots: { default: "The cards." },
			demo: { report: "Quarterly report", photos: "Photos", notes: "Meeting notes", budget: "Budget" },
		},
		"gallery-card": {
			name: "Gallery card",
			description: "A card that is mostly its picture, for a wall of them: photographs, templates, covers.",
			props: {
				title: { description: "The card's name, under the picture." },
				subtitle: { description: "A second line under the name." },
				description: { description: "A line or two about what the picture shows." },
				coverPhoto: { description: "The picture the card is mostly made of." },
				ratio: { description: "How tall the picture stands against its width, as a CSS ratio." },
				selection: {
					description:
						"How picking the card is shown: a mark in the corner, a number for the order, a tint, or nothing.",
				},
				selected: { description: "The card is picked." },
				order: {
					description: "Where this card comes in the picked order, with ordered selection. 0 leaves the ring empty.",
				},
			},
			presets: { default: "Default", wide: "Wide", ordered: "Numbered", checkbox: "Picked, with a mark" },
			slots: {
				preview: "The picture, in place of a cover photo.",
				actions: "Buttons beside the title.",
				default: "Anything else, under the body.",
			},
		},
		"coach-indicator": {
			name: "Coach indicator",
			description: "The pulsing rings that point at the thing a coach mark is talking about.",
			props: {
				ownColor: {
					description: "A color of the page's own for the rings, in place of the variant's.",
				},
				variant: {
					description: "Colored with the theme, or fixed light or dark for a surface that does not follow it.",
				},
				quiet: { description: "A single still ring rather than three that pulse." },
				label: { description: "What the rings are pointing at. Left empty they are treated as decoration." },
			},
			presets: { ownColor: "A color of its own", default: "Default", quiet: "Quiet", danger: "Danger", light: "Light" },
		},
		"clear-button": {
			name: "Clear button",
			description:
				"The little round cross that empties a field, dismisses a tag, or takes a picture back out of an upload.",
			props: {
				label: { description: "What it clears. The button is a cross and no words, so without this it says nothing." },
				size: { description: "Size of the button and its cross." },
				treatment: {
					description:
						"Standard for the page, over background for a color or picture, static white for a dark surface.",
				},
				quiet: { description: "Drops the round background until the pointer is on it." },
				disabled: { description: "The button cannot be pressed." },
			},
			presets: { default: "Default", quiet: "Quiet", overBackground: "Over a background", disabled: "Disabled" },
		},
		checkbox: {
			name: "Checkbox",
			description:
				"A box that is on, off, or neither. The words beside it are part of the control: clicking them ticks the box.",
			props: {
				label: { description: "The words beside the box." },
				hideLabel: {
					description:
						"The label is read out but not drawn, for a box whose meaning is plain from where it sits — the one at the head of a table's column, say.",
				},
				size: { description: "Size of the box and its words." },
				checked: { description: "The box is ticked." },
				indeterminate: {
					description: "Neither on nor off: the dash a parent box wears when some of its children are ticked.",
				},
				emphasized: { description: "The accented tick, where the choice carries weight." },
				readOnly: {
					description: "Shown and read out, but not to be changed. Unlike disabled it stays in the tab order.",
				},
				disabled: { description: "The box cannot be ticked and is skipped by the keyboard." },
				name: { description: "The name a form would send it under." },
				value: { description: "The value a form would send when it is ticked." },
				validation: { description: "Whether what the field holds has been checked, and how it came out." },
				fullWidth: { description: "Fill the column the field is in, rather than its own width." },
				helpText: {
					description: "The words underneath, for what the label cannot say on its own.",
				},
				errorText: {
					description: "What to say there instead while it is invalid.",
				},
			},
			presets: {
				default: "Default",
				checked: "Ticked",
				indeterminate: "Half-ticked",
				disabled: "Disabled",
				valid: "Valid",
				invalid: "Invalid",
			},
		},
		card: {
			name: "Card",
			description:
				"A thing on a page — a file, a project, a person — with its picture, its name and a line or two about it.",
			props: {
				title: { description: "The card's name, the first line of words it carries." },
				subtitle: { description: "A second line under the name: a kind, a size, a date." },
				description: { description: "A line or two about the thing the card stands for." },
				coverPhoto: { description: "The picture across the top, or down the side when the card lies horizontal." },
				footer: {
					description: "The small print under the body. Left out on a card lying horizontal, as Spectrum draws it.",
				},
				quiet: { description: "No border, for a grid of cards on a page that is already a surface." },
				orientation: { description: "Vertical, with the picture above the words, or horizontal with it beside them." },
				selectable: {
					description: "The card can be picked: it answers a click and the Enter key, and says what it is.",
				},
				selected: { description: "The card is picked." },
				dropTarget: { description: "Something is being dragged over the card." },
			},
			presets: { default: "Default", quiet: "Quiet", horizontal: "Horizontal", selectable: "Picked" },
			slots: {
				preview: "The picture, in place of a cover photo.",
				actions: "Buttons beside the title.",
				default: "Anything else, under the body.",
			},
		},
		"button-group": {
			name: "Button group",
			description:
				"The buttons a dialog, a form or a card ends with — the ones that belong together and are read as a set.",
			props: {
				size: {
					description:
						"Size of the buttons in the group. S also closes the gaps between them; M leaves each button its own size.",
				},
				vertical: { description: "Stacks the buttons in a column, each as wide as the widest." },
				alignment: { description: "Where the buttons sit when the group has more room than they need." },
				label: { description: "What the buttons are for, read out before them." },
			},
			presets: {
				default: "Default",
				vertical: "Vertical",
				end: "Aligned to the end",
				compact: "Compact",
				large: "Large",
			},
			slots: { default: "The buttons." },
			demo: { save: "Save", cancel: "Cancel" },
		},
		"audio-player": {
			name: "Audio player",
			description:
				"Plays a sound, with the controls to work it: play and pause, a scrubber, a clock, how loud and how fast.",
			props: {
				src: { description: "The sound to play. Anything an audio element can load: a file, a stream, a data URI." },
				label: { description: "What is playing, shown above the controls. Left out when there is nothing to say." },
				size: { description: "Size of the player and its type." },
				download: { description: "Offers the sound as a download, beside the other controls." },
				loop: { description: "Starts again at the end." },
				autoplay: { description: "Starts as soon as the sound can play. A browser only allows this while muted." },
				disabled: { description: "The controls are there but cannot be worked." },
				playing: { description: "Whether the sound is playing. Working the play button comes back here." },
				muted: { description: "Whether the sound is silenced. The volume it would play at is kept." },
				volume: { description: "How loud, from 0 to 1." },
				rate: { description: "How fast it plays. 1 is as recorded." },
			},
			presets: { default: "Default", labelled: "Labelled", large: "Large", disabled: "Disabled" },
		},
		"action-menu": {
			name: "Action menu",
			description:
				"A button that opens a short menu of things to do. The rows are its children; picking one says which was picked and shuts the menu.",
			props: {
				placement: {
					description: "Which side of the button the menu opens on. It moves to the other side when there is no room.",
				},
				tip: { description: "Gives the menu a small triangle pointing back at the button." },
				size: { description: "Size of the button and the rows." },
				label: { description: "What the button does. It wears an icon and no words, so it says nothing without one." },
				icon: {
					description: "The icon on the button. The three dots are what an action menu wears nearly everywhere.",
				},
				alignment: { description: "Which edge of the button the menu lines up with." },
				quiet: { description: "Drops the button's background until it is hovered." },
				disabled: { description: "The button cannot be pressed and the menu cannot be opened." },
				open: { description: "Whether the menu is showing. Closing it any other way comes back here." },
			},
			presets: { default: "Default", open: "Open", quiet: "Quiet", disabled: "Disabled", tip: "With tip" },
			demo: {
				rename: "Rename",
				duplicate: "Duplicate",
				sortName: "Sort by name",
				sortDate: "Sort by date",
				rulers: "Show rulers",
				delete: "Delete",
			},
			slots: { default: "The rows, as `<ActionMenuItem>` children." },
		},
		accordion: {
			name: "Accordion",
			description:
				"A stack of sections, each a heading you press and what it hides. The sections are its children, and each keeps its own open state.",
			props: {
				size: { description: "Size of the headings and the room they take." },
				density: { description: "How much room each heading takes. Regular is Spectrum's own." },
				single: { description: "Opening one section shuts the others, for a list where one thing is read at a time." },
				disabled: { description: "Takes every section out of use. A section can also be disabled on its own." },
			},
			presets: {
				default: "Default",
				single: "Single",
				compact: "Compact",
				spacious: "Spacious",
				disabled: "Disabled",
			},
			demo: {
				shippingLabel: "Shipping",
				shipping: "Arrives in three days, or the next day if you ask at the till.",
				returnsLabel: "Returns",
				returns: "Thirty days, no questions, as long as it comes back in its box.",
				warrantyLabel: "Warranty",
				warranty: "Two years from the day it ships, parts and labour.",
			},
			slots: { default: "The sections, as `<AccordionItem>` children." },
		},
		"asset-list": {
			name: "Asset list",
			description:
				"A list of things — files, folders, sounds, pictures — each with its name and what it is. It is a tree: a folder row holds the rows under it. The rows are its children.",
			props: {
				label: {
					description: "What this is a list of. A tree with no name gives a screen reader nothing to announce.",
				},
				selectable: { description: "Puts a tick on every row, for a list you pick from." },
			},
			presets: { default: "Default", selectable: "Selectable" },
			demo: { report: "Report.pdf", photos: "Photos", picture: "boat.jpg", track: "Theme.wav" },
			slots: { default: "The rows, as `<AssetListItem>` children. A folder's rows are its children in turn." },
		},
		"asset-card": {
			name: "Asset card",
			description:
				"One thing in a gallery: its picture, its name, and whatever is worth saying about it. A card that can be picked is a control — it says it was picked and leaves what that means to the app.",
			props: {
				title: { description: "The name of the thing." },
				detail: { description: "The small text beside the name: a file type, a size, a date." },
				content: { description: "A line or two under the header. Children replace it." },
				kind: { description: "What the asset stands for when there is no picture: a file or a folder." },
				src: { description: "The picture." },
				selection: {
					description:
						"How picking the card is shown: a mark in the corner, a number in the picked order, or only a tint with the picture drawn in a little.",
				},
				selected: { description: "Whether this card is picked." },
				order: { description: "Where this card comes in the picked order, for the numbered kind. 0 is unnumbered." },
				dropTarget: { description: "Something is being dragged onto the card." },
			},
			presets: {
				default: "Default",
				checkbox: "Picked, with a mark",
				ordered: "Picked, numbered",
				highlight: "Picked, highlighted",
				folder: "Folder",
			},
			slots: { default: "What is said about the thing, in place of the text." },
			events: { select: "The card was picked or unpicked. The detail is the new state." },
		},
		asset: {
			name: "Asset",
			description:
				"What a thing looks like before you open it: a picture of it, or the drawing of a file or a folder when there is no picture. It fills the box it is given, so the box decides how big it is.",
			props: {
				kind: { description: "What the asset stands for. An image shows itself; a file and a folder are drawn." },
				src: { description: "The picture, for an image. With nothing to show it falls back to the file drawing." },
				label: {
					description:
						"What the picture is of. A file or a folder beside its own name is decoration, and is left out of the reading unless this says otherwise.",
				},
			},
			presets: { image: "Image", file: "File", folder: "Folder", empty: "Image with nothing to show" },
		},
		"address-form": {
			name: "Address form",
			description:
				"A form that asks for an address the way the country asks for it: its fields, in its order, with its own words — and no postal code where the country has none.",
			props: {
				countries: {
					description:
						"Which countries may be chosen: group names, country codes, or both. `eu`, `europe,GB,CH`, `US,CA,MX`. One country fixes it and hides the row.",
				},
				exceptCountries: {
					description: "Countries to take out of that set. Groups and codes, the same as `countries`.",
				},
				onlyCountries: {
					description:
						"Narrow the set to these. Neither this nor `exceptCountries` can add a country the set never had.",
				},
				countryNote: {
					description:
						"Where to say which countries the form takes: `field` under the country picker, `form` under the whole form, empty for nowhere.",
				},
				except: { description: "Fields to leave out, comma separated." },
				only: {
					description: "Keep just these fields. Neither this nor `except` can add a field the country does not have.",
				},
				errors: {
					description:
						"Per-field messages as `field=message` pairs. A field named here is invalid and the message becomes its own help text.",
				},
				fieldHelp: { description: "Per-field hints, same shape. Shown under a field when it has no error." },
				labels: { description: "Per-field label overrides, same shape: `postalCode=ZIP code`." },
				autocompleteSection: {
					description: "The autofill section, for a page with both a shipping and a billing address.",
				},
				submitted: {
					description:
						"Set when a submit has been tried: from then on every error shows, whether or not the field has been visited.",
				},
				touched: { description: "Which fields have been left, so an error can wait until they have." },
				country: { description: "Which country's layout to use, as an ISO code. Changing it redraws the whole form." },
				helpText: { description: "A hint under the whole form." },
				errorText: {
					description: "What to say when the form is wrong. Replaces the hint rather than stacking under it.",
				},
				label: { description: "The name over the form." },
				short: { description: "Only what a delivery needs: the company line is dropped." },
				hideCountry: { description: "Hides the country row, for a form that already knows where it is shipping." },
				size: { description: "How big the fields are." },
				required: { description: "Marks every field it draws as required." },
				disabled: { description: "Greys the form out and stops it taking input." },
				readOnly: { description: "Shows what it holds without letting it be changed." },
				validation: { description: "Whether the fields draw as neutral, valid or invalid." },
				givenName: { description: "First name." },
				familyName: { description: "Last name." },
				firstFamilyName: { description: "First surname, in countries that take two." },
				secondFamilyName: { description: "Second surname, in countries that take two." },
				companyName: { description: "Company, where the country's layout has a line for it." },
				address1: { description: "Street and number." },
				address2: { description: "Apartment, suite or floor." },
				addressNum: { description: "Building number, where it is asked for separately." },
				city: { description: "Town or city." },
				postalCode: { description: "Postal code. Not drawn at all in the countries that have none." },
				state: { description: "State, where that is what the country calls it." },
				region: { description: "Region, where that is what the country calls it." },
				province: { description: "Province, where that is what the country calls it." },
				prefecture: { description: "Prefecture, as Japan calls it." },
				republic: { description: "Republic, as Russia calls it." },
				do: { description: "Province, as Korea calls it." },
				si: { description: "City, as Korea calls it." },
				gu: { description: "District, as Korea calls it." },
				dong: { description: "Neighbourhood, as Korea calls it." },
			},
			presets: {
				narrowed: "EU, minus the islands",
				noteOnForm: "Note under the form",
				euOnly: "EU only",
				fixed: "One country",
				invalid: "With an error",
				default: "Default",
				japan: "Japan",
				britain: "Britain",
				noPostalCode: "No postal code",
				short: "Short",
				known: "Country known",
			},
			events: {
				input: "When any field changes. The detail carries the field, its value and the whole address.",
			},
		},
		"action-bar": {
			name: "Action bar",
			description:
				"The bar that slides in when things are selected, saying how many and offering what can be done with them. The actions are its children, usually an action group.",
			props: {
				open: { description: "Slides the bar in. Closed, it has no height and nothing in it can be reached." },
				selection: { description: "What is selected, in words: “2 selected”. The app counts, the bar shows." },
				label: {
					description:
						"The accessible name of the bar. Without one it falls back to the selection text, which changes as the count does.",
				},
				closeLabel: { description: "The accessible name of the close button." },
				emphasized: { description: "A darker bar, for when it sits over content rather than under it." },
				sticky: { description: "Sticks to the bottom of its container as the page scrolls." },
				fixed: { description: "Fixes the bar to the viewport instead of the container." },
				flexible: { description: "Fills the width it is given instead of keeping the bar's own maximum width." },
			},
			presets: { default: "Default", emphasized: "Emphasized", flexible: "Flexible", closed: "Closed" },
			demo: { edit: "Edit", copy: "Duplicate", delete: "Delete" },
			slots: { default: "What can be done with the selection, usually an `<ActionGroup>`." },
			events: { close: "The close button was pressed. Clear the selection — the bar does not." },
		},
		breadcrumbs: {
			name: "Breadcrumbs",
			description:
				"The trail of where a page sits: each step above it, then the page itself. It is a navigation landmark holding a list of crumbs, and the crumbs are its children.",
			props: {
				label: {
					description:
						"The name of the navigation landmark. A page with more than one navigation gives a screen reader nothing to tell them apart otherwise.",
				},
				compact: {
					description: "Smaller type and tighter spacing, for a trail inside a panel rather than above a page.",
				},
				multiline: { description: "Lets the trail wrap, with the current page on a line of its own." },
				size: { description: "Size of the trail's text. Simba's own: Spectrum's breadcrumbs come in one size." },
				separator: { description: "What stands between two crumbs. Simba's own; Spectrum draws a chevron." },
			},
			presets: {
				default: "Default",
				compact: "Compact",
				multiline: "Multiline",
				large: "Large",
				slash: "Slash separators",
			},
			demo: { home: "Home", reports: "Reports", year: "2026", quarter: "Q3" },
			slots: { default: "The crumbs, as `<BreadcrumbItem>` children. Mark the last one `current`." },
		},
		"action-group": {
			name: "Action group",
			description:
				"A row — or a column — of action buttons that belong together: a toolbar. The buttons are its children, and each keeps its own state; the group arranges them, names the set, and lets the arrow keys move between them.",
			props: {
				emphasized: {
					description:
						"Every button in the group shows its selected state in the accent color, as if each had `emphasized`.",
				},
				static: {
					description:
						"Every button in the group in Spectrum's static white or black, for a toolbar on a photo or a colored banner. A button with a `static` of its own keeps it.",
				},
				iconOnly: { description: "Every button shows its icon alone; its label stays as its accessible name." },
				disabled: { description: "Disables every button in the group at once." },
				label: {
					description: "The group's accessible name. A toolbar of icon buttons says nothing about itself without one.",
				},
				size: { description: "Size of the group's spacing. Give the buttons the same size." },
				role: {
					description:
						"A toolbar is a set of controls acting on something, and answers to the arrow keys; a group is a plain container.",
				},
				vertical: { description: "Stacks the buttons in a column instead of a row." },
				compact: { description: "Joins the buttons into one shared outline, with no gaps between them." },
				quiet: { description: "Drops the buttons' background until they are hovered." },
				justified: { description: "Stretches the buttons to fill the row." },
				showLabels: {
					description:
						"Shows the buttons' text as well as their icons. A control for this demo, not a prop of the group — each button decides for itself with `hideLabel`.",
				},
			},
			presets: {
				default: "Default",
				compact: "Compact",
				quiet: "Quiet",
				vertical: "Vertical",
				justified: "Justified",
				withText: "With text",
				withTextCompact: "With text, compact",
			},
			demo: { bold: "Bold", italic: "Italic", underline: "Underline" },
			slots: { default: "The buttons of the group, each with `item` set." },
		},
		"field-label": {
			name: "Field label",
			description:
				"The small text that names a field, with the asterisk that marks it required. It renders a <label> when it is given a field to label and a <span> when it is standing text, such as the count in an action bar.",
			props: {
				label: { description: "The text. Children replace it, for a label that needs more than a string." },
				forId: {
					description:
						"The id of the form control this labels. With one it is a `<label for>`; without one it is a `<span>`.",
				},
				size: { description: "Size of the text, matched to the field it names." },
				side: { description: "Puts the label beside its field instead of above it, aligned left or right." },
				required: {
					description: "Shows the asterisk. Mark the field itself required too — this is only the sign of it.",
				},
				disabled: { description: "Dims the label, for a field that is out of use." },
			},
			presets: {
				default: "Default",
				required: "Required",
				beside: "Beside the field",
				standing: "Standing text",
				disabled: "Disabled",
			},
			slots: { default: "The label's content, in place of the text." },
		},
		"close-button": {
			name: "Close button",
			description:
				"The cross that dismisses something: a dialog, a toast, an action bar. It carries no text, so its label is read out instead.",
			props: {
				size: { description: "Size of the button, matched to what it sits in." },
				static: {
					description:
						"Fixes the colors for a colored or photographic background, where the theme's own would be unreadable.",
				},
				disabled: { description: "Takes the button out of use, for both pointer and keyboard." },
				label: { description: "The accessible name. The button shows no text, so this is all a screen reader has." },
			},
			presets: {
				default: "Default",
				small: "Small",
				staticWhite: "On a dark background",
				staticBlack: "On a light background",
				disabled: "Disabled",
			},
			events: { click: "The button was pressed." },
		},
		"action-button": {
			name: "Action button",
			description:
				"Action buttons are the small buttons of toolbars and action groups. Unlike a button, one has a state of its own — selected or not — which suits “bold”, “list view”, “show grid”.",
			props: {
				controls: {
					description:
						"The id of what the button shows and hides. Set, selected is read out as expanded or collapsed rather than pressed.",
				},
				hasPopup: {
					description:
						"What the button opens, for screen readers (`aria-haspopup`): `menu`, `listbox`, `tree`, `grid` or `dialog`, or `true` for a menu. Nothing changes on screen; `hold` draws the corner mark.",
				},
				label: {
					description: "Text of the button. With `hideLabel`, it stays as the accessible name.",
				},
				icon: {
					description: "Name of a Spectrum workflow icon shown before the label.",
					placeholder: "e.g. Edit",
				},
				hideLabel: {
					description: "Icon-only button. Keep a `label` so screen readers can name it.",
				},
				size: {
					description: "Size of the button.",
				},
				quiet: { description: "Drops the background until the button is hovered." },
				emphasized: {
					description: "Colors the selected state with the accent color instead of grey.",
				},
				static: {
					description:
						"Fixes the colors to white or black, for a button over a photo or a colored banner where the theme's own colors would disappear.",
				},
				variant: {
					description:
						"Color and meaning, the same set the Button has. `neutral` is Spectrum's own action button, which is what one looks like in a toolbar.",
				},
				look: {
					description: "Filled or outlined, as on the Button. Separate from `treatment`, which makes the button quiet.",
				},
				pending: {
					description:
						"Shows a progress circle next to the label, in the button's own colors, slightly faded. The button stays focusable but swallows clicks.",
				},
				pendingLabel: {
					description: "Word read after the label while pending (“Save pending”). Set it to translate it.",
				},
				succeeded: {
					description:
						"Shows success: the success variant, a checkmark and `successLabel`. Set by `action=` after the action finishes, or set it yourself.",
				},
				successLabel: {
					description: "Label shown on success (“Saved”). Empty keeps the label.",
				},
				successDuration: {
					description: "How long success shows, in milliseconds. 0 keeps it until the next click.",
				},
				failed: {
					description:
						"Shows the error: the danger variant, an alert icon and `errorLabel`. Set by `action=` when the action fails or times out, or set it yourself.",
				},
				errorLabel: {
					description: "Label shown on an error (“Failed”). Empty keeps the label.",
				},
				errorDuration: {
					description: "How long the error shows, in milliseconds. 0 keeps it until the next click.",
				},
				timeout: {
					description:
						"Milliseconds `action=` waits before it gives up with a TimeoutError. 0 waits as long as it takes.",
				},
				warned: {
					description:
						"Shows the warning: the warning variant, an alert icon and `warningLabel`. Set by `action=` when the action resolves with `{ warning }`, or set it yourself.",
				},
				warningLabel: {
					description: "Label shown for a warning (“Partly sent”). Empty keeps the label.",
				},
				retries: {
					description: "How many more times `action=` tries after a retryable error (network or 5xx).",
				},
				retryDelay: {
					description: "Milliseconds before the first retry; each later retry waits twice as long.",
				},
				slowAfter: {
					description: "Milliseconds pending before the button says `slowLabel`. 0 never does.",
				},
				slowLabel: {
					description: "Label while it's slow (“Still sending…”). Empty keeps the label.",
				},
				slow: {
					description: "Pending for longer than `slowAfter`: shows `slowLabel`. Set by the button itself.",
				},
				waitSeconds: {
					description:
						"Seconds the button stays locked after a rate limit (an error with `retryAfter`), counting down.",
				},
				waitLabel: {
					description:
						"Label while locked; `{seconds}` is the countdown (“Try again in {seconds} s”). Empty keeps the label.",
				},
				selected: {
					description: "Whether the button is pressed. Reported as `aria-pressed`.",
				},
				disabled: {
					description: "Stops the button working and dims it.",
				},
				hold: {
					description:
						"Shows the corner mark that says there is more behind a press and hold, for a button that opens a menu.",
				},
				item: {
					description:
						"Marks the button as one item of an `<ActionGroup>`, which is what lets the group shape and space it.",
				},
				toggles: {
					description:
						"Whether the button is a toggle. Off for a button that triggers something instead of staying pressed, which also drops `aria-pressed`.",
				},
			},
			presets: {
				default: "Default",
				iconOnly: "Icon only",
				selected: "Selected",
				emphasized: "Emphasized",
				quiet: "Quiet",
				hold: "Hold",
				disabled: "Disabled",
				variants: "Danger",
				outline: "Outlined success",
				saving: "Saving",
				failing: "Saving, with an error",
			},
		},
		avatar: {
			name: "Avatar",
			description:
				"An avatar shows who someone is: their picture, or their initials when there is no picture. A status dot can say whether they are around — and the status is spoken as well as shown.",
			props: {
				name: {
					description:
						"The person. Used for the initials when there is no picture, and as the accessible name of the avatar.",
				},
				src: {
					description:
						"The picture. With none, the initials of `name` are drawn in a color taken from the name, so one person keeps the same color everywhere.",
					placeholder: "e.g. /people/ada.jpg",
				},
				size: {
					description: "Size of the avatar.",
				},
				status: {
					description:
						"A presence dot. It is added to the accessible name too, since a colored dot alone says nothing to someone who cannot see it.",
				},
				href: {
					description: "Makes the avatar a link to this address.",
					placeholder: "e.g. /people/ada",
				},
				disabled: {
					description: "Dims the avatar and drops the link.",
				},
			},
			presets: {
				initials: "Initials",
				picture: "Picture",
				online: "Online",
				busy: "Busy",
				link: "As a link",
				pictureLink: "Picture, as a link",
				small: "Small",
				disabled: "Disabled",
			},
		},
		badge: {
			name: "Badge",
			description:
				"Badges label a state or a category in a compact way — a status beside a title, a count on a card. The six semantic variants carry meaning; the colors do not, so never let color alone say what happened.",
			props: {
				ownColor: {
					description:
						"A color of the page's own, in place of the variant's. The label stays as it is, so pick something a white label can be read on.",
				},
				label: {
					description:
						'Text of the badge. Written as the tag\'s content (`<Badge> "Draft"`) or as `label=`. With an icon and no label, it becomes the accessible name.',
				},
				variant: {
					description:
						"Meaning or color. `accent`, `informative`, `neutral`, `positive`, `notice` and `negative` are read as meaning; the rest are colors for telling categories apart.",
				},
				size: {
					description: "Size of the badge.",
				},
				icon: {
					description:
						"Name of a Spectrum workflow icon shown before the label. With no label, the badge is icon-only.",
					placeholder: "e.g. Checkmark",
				},
				hideLabel: { description: "Icon-only badge. Keep a `label` so screen readers can name it." },
				fixed: {
					description: "Pins the badge to an edge of whatever contains it, for a badge over a card or an image.",
				},
			},
			presets: {
				ownColor: "A color of its own",
				default: "Default",
				shipped: "Shipped",
				failed: "Failed",
				notice: "Needs review",
				category: "Category",
				large: "Large accent",
				iconOnly: "Icon only",
			},
		},
		button: {
			name: "Button",
			description:
				"Buttons let people take an action or navigate. Use one accent button for the most important action in a view, and primary or secondary buttons for the rest.",
			props: {
				uiIcon: {
					description:
						"A Spectrum UI icon drawn inline — a chevron, a cross — rather than a workflow icon fetched by name. The two sets are separate: `icon` cannot draw one of these.",
				},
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
				noWrap: {
					description: "Keep the label on one line and truncate it with an ellipsis.",
				},
				fullWidth: {
					description: "Fills the width of its container, for forms, dialogs and narrow screens.",
				},
				disabled: {
					description: "Not interactive. Clicks never reach your handlers.",
				},
				pending: {
					description:
						"Shows a progress circle next to the label, in the button's own colors, slightly faded. The button stays focusable but swallows clicks.",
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
					description:
						"Native button type, for buttons inside forms. Don't combine `submit` with `action=`: one click would submit the form and run the action, so the work runs twice (the Button warns in development).",
				},
				pendingLabel: {
					description: "Word read after the label while pending (“Save pending”). Set it to translate it.",
				},
				succeeded: {
					description:
						"Shows success: the success variant, a checkmark and `successLabel`. Set by `action=` after the action finishes, or set it yourself.",
				},
				successLabel: {
					description: "Label shown on success (“Saved”). Empty keeps the label.",
				},
				successDuration: {
					description: "How long success shows, in milliseconds. 0 keeps it until the next click.",
				},
				failed: {
					description:
						"Shows the error: the danger variant, an alert icon and `errorLabel`. Set by `action=` when the action fails or times out, or set it yourself.",
				},
				errorLabel: {
					description: "Label shown on an error (“Failed”). Empty keeps the label.",
				},
				errorDuration: {
					description: "How long the error shows, in milliseconds. 0 keeps it until the next click.",
				},
				timeout: {
					description:
						"Milliseconds `action=` waits before it gives up with a TimeoutError. 0 waits as long as it takes.",
				},
				warned: {
					description:
						"Shows the warning: the warning variant, an alert icon and `warningLabel`. Set by `action=` when the action resolves with `{ warning }`, or set it yourself.",
				},
				warningLabel: {
					description: "Label shown for a warning (“Partly sent”). Empty keeps the label.",
				},
				retries: {
					description: "How many more times `action=` tries after a retryable error (network or 5xx).",
				},
				retryDelay: {
					description: "Milliseconds before the first retry; each later retry waits twice as long.",
				},
				slowAfter: {
					description: "Milliseconds pending before the button says `slowLabel`. 0 never does.",
				},
				slowLabel: {
					description: "Label while it's slow (“Still sending…”). Empty keeps the label.",
				},
				slow: {
					description: "Pending for longer than `slowAfter`: shows `slowLabel`. Set by the button itself.",
				},
				waitSeconds: {
					description:
						"Seconds the button stays locked after a rate limit (an error with `retryAfter`), counting down.",
				},
				waitLabel: {
					description:
						"Label while locked; `{seconds}` is the countdown (“Try again in {seconds} s”). Empty keeps the label.",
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
				publish: "Publish (success)",
				saving: "Saving…",
				saveWithFeedback: "Save with feedback (click it)",
				overAnImage: "Over an image",
				link: "Link",
			},
		},
		icon: {
			name: "Icon",
			description:
				"A Spectrum workflow icon by name, drawn in the current text color. Give it a label when it carries meaning on its own; leave the label empty when text next to it already says the same.",
			props: {
				iconSet: {
					description:
						"Which kind of icon the name is: a workflow icon from an icon pack, or one of Spectrum's UI icons (such as Chevron100), whose size is in its name.",
				},
				fill: {
					description: "The color the icon is drawn in, as any CSS color. Empty takes the color of the text around it.",
				},
				name: {
					description:
						"Workflow icon name (`Edit`, `Delete`, `Star` …). The Icons field suggests every available name — Spectrum's UI icons (`ChevronDown100`, `Cross100` …) when `iconSet` is UI.",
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
					description:
						"Mirror the icon in right-to-left pages (for arrows and other direction-dependent icons). Left to right it does nothing: set Direction to RTL at the top of the page to see it.",
				},
			},
			presets: {
				filled: "A color of its own",
				uiIcon: "A UI icon",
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
				staticWhite: { description: "White whatever the theme says, for a circle on a picture or a colored panel." },
				ownColor: {
					description: "A color of the page's own for the filled part of the ring.",
				},
				size: {
					description: "Size of the circle.",
				},
				color: {
					description:
						"Color: Spectrum's blue on grey, or `current` for the surrounding text color (over an image, on a colored background, inside a button).",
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
				ownColor: "A color of its own",
				default: "Default",
				loadingIndeterminate: "Loading (indeterminate)",
				almostDone: "Almost done",
				overAnImage: "Over an image",
			},
		},
	},
	themePage: {
		moveHeading: "Replace what is there?",
		moveConfirm: "Replace it",
		moveCancel: "Leave it alone",
		moveBody: "%{name} is already set for %{applies}. Moving this one there writes over that value.",
		changedHeading: "What this theme changes",
		usedByComponent: "Used by component",
		anyComponent: "Any component",
		onlyRoots: "Only root variables",
		showUsedBy: "Show which components use each variable",
		scopes: {
			all: "both schemes",
			light: "light only",
			dark: "dark only",
		},
		history: "History",
		historyHelp:
			"Every change to this theme, oldest first. Undo and redo move through it; a greyed row is one you have stepped back past.",
		historyEmpty: "No changes yet. Set a variable and it shows up here.",
		historyLabel: "Undo and redo",
		historySet: "%{name} → %{value}",
		historyRemoved: "Removed %{name}",
		historyCleared: "Cleared %{count} variables",
		historyLoaded: "Loaded %{count} variables",
		savedAt: "saved %{when}",
		undo: "Undo",
		redo: "Redo",
		switchHeading: "Switch theme?",
		switchConfirm: "Switch and lose history",
		switchCancel: "Stay here",
		switchBody: "Moving to “%{name}” throws away the %{count} undo steps on this theme. The theme itself is kept.",
		title: "Theme studio",
		description:
			"Build a theme for your app: override any Spectrum variable, watch it on real components in both color schemes, and take the whole set away as one file.",
		themes: "Themes",
		newTheme: "New theme",
		newName: "New theme",
		deleteTheme: "Delete",
		drop: "Drop a theme file here, or click to choose one",
		imported: "Read %{count} overrides into “%{name}”.",
		importEmpty: "No overrides found in that file.",
		preview: "How it looks",
		previewHelp: "The same components in both color schemes. A scoped override shows in one pane only.",
		variables: "Every variable",
		variablesHelp:
			"Everything this page declares. Open one to see what it is built from, which components it reaches, and to set it for either scheme.",
		onlyOverridden: "Only what I changed",
		found: "%{count} variables",
		overridden: "Changed",
		default: "Default",
		affects: "Affects",
		affectsNone: "No component reads this one.",
		contrast: "Contrast",
		revert: "Back to default",
		scheme: {
			light: "Light",
			dark: "Dark",
		},
		sample: {
			title: "Invite a teammate",
			text: "They'll get an email with a link to join. You can change their role later.",
			field: "Email",
			fieldValue: "sam@example.com",
			save: "Send invite",
			cancel: "Cancel",
			primary: "Primary",
			done: "Done",
			careful: "Careful",
			star: "Starred",
			progress: "Two thirds done",
			edit: "Edit",
			copy: "Copy",
			delete: "Delete",
			working: "Working",
		},
	},

	themeStudio: {
		formatImba: "Imba",
		formatCss: "CSS",
		title: "Theme",
		help: "Give any Spectrum variable a new value. The whole site shows your theme while you build it, and it leaves as one file you can drop into an app.",
		variable: "Variable",
		value: "Value",
		scope: "Applies to",
		useCurrent: "Use current color",
		add: "Add to theme",
		empty: "Nothing overridden yet. Name a variable above, give it a value, and the whole site follows.",
		remove: "Remove %{name}",
		name: "Theme name",
		format: "File format",
		download: "Download",
		clear: "Clear theme",
		setToken: "Set %{name} to the current color",
		scopes: {
			all: "Both schemes",
			light: "Light only",
			dark: "Dark only",
		},
	},

	preview: {
		default: "Default",
		view: "View",
		viewCards: "Interactive",
		viewPresets: "All presets",
		hideCode: "Hide code",
		code: "Code",
		presets: "%{name} presets",
		description:
			"Every component in simba. Switch presets to see its variants, open the code to copy it, or go to a component's page for every option. The theme switcher at the top applies here too.",
	},
	codeBlock: {
		copied: "Copied",
		copy: "Copy",
	},
	mods: {
		expandAll: "Expand all",
		collapseAll: "Collapse all",
		groupCount: "%{rows} of %{hooks}",
		help: "Spectrum reads these custom properties before its own tokens. Set them on the tag (as below) or on any ancestor to restyle without overriding Spectrum's selectors.",
		filter: "Filter, e.g. radius",
		property: "Custom property",
		current: "Current value",
		override: "Override",
		value: "value",
		overrideName: "Override %{name}",
		none: "No custom properties match.",
		sectionOwn: "Its own",
		sectionOther: "Read through this one",
		sectionGlobal: "Global",
		kindColor: "Color",
		kindSize: "Size",
		kindSpacing: "Spacing",
		kindCorner: "Corner",
		kindType: "Type",
		kindMotion: "Motion",
		kindLayout: "Layout",
		kindOther: "Uncategorised",
		states: "%{count} states",
		collapse: "Hide states",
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
				"The package is on GitHub Packages as `@illogikal/simba`. Point the `@illogikal` scope at GitHub's registry, with a GitHub token that can read packages (`read:packages`) in `GITHUB_TOKEN`:",
			manager: "Package manager",
			alias: "Then install it under its plain name, so every import is `simba/…`:",
		},
		compile: {
			browser:
				"The package ships Imba source, not compiled JavaScript, so your build compiles the .imba files inside `node_modules/simba` too. The package brings the Bun plugin that does it (`simba/bun-plugin`); use it for the browser build:",
			preload:
				"Code that Bun runs directly (a server, tests) needs the plugin too, from a preload file listed in `bunfig.toml` (`preload = ['./preload.ts']`):",
		},
		theme: {
			apply:
				"Importing the package brings the Spectrum tokens. `theme.apply!` puts the color, scale and direction classes on <html> and keeps them in sync with the theme store (saved in localStorage).",
			manual: "Without `theme.apply!`, put the classes on <html> yourself:",
			strings:
				"Components have a few words of their own: a ProgressCircle's label and the word a pending Button adds to its name (“Save pending”). They're English; set them once for your app's language, before you create stores:",
		},
		icons: {
			serve:
				"Icons come from packs. Out of the box there is one, `spectrum`, which fetches Spectrum's workflow icons by name from `/icons/<Name>.svg` — the package ships them, so serve them from it, or point that pack elsewhere with `setIconBaseUrl(url)`.",
			packs:
				"A pack is any named set of drawings, so your own library is a line of setup rather than a fork. Fetching one icon at a time is the cheapest way to carry a big library: each file is a few hundred bytes, cached on its own, and a page pays only for what it draws. A small set an app always needs can be compiled in instead, with nothing to fetch at all.",
			sprite:
				"Already have a sprite? `spriteIconPack` fetches one file of `<symbol>` elements or a JSON map, and `symbolIconPack` reads the symbols an app has inlined in its own HTML. `bun run icons:split <sprite> <out>` turns a sprite into one file per icon, ready to host.",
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
	usedBy: {
		label: "Used by",
		count: {
			one: "Used by %{count} component",
			other: "Used by %{count} components",
		},
		help: "A component is listed when it reads the variable, or reads one that resolves to it — so it is what the component uses unless a more specific variable is set.",
	},

	variables: {
		details: "Details for %{name}",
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
	colorReadout: {
		hue: "hue",
		saturation: "saturation",
		value: "value",
		chroma: "chroma",
		lightness: "lightness",
		alpha: "alpha",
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
		addAllFromImage: "Add all to the palette (%{count})",
		allInPalette: "All in the palette",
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
		unclosedHandler: "Unclosed ( in an event handler",
		unexpected: 'Unexpected "%{char}"',
		unclosedTag: "<%{tag}> is missing its closing >",
		noContent: "<%{tag}> takes no text content",
		unclosedContent: "Unclosed string after >",
		contentString: "Content after > must be a quoted string",
	},
	formSubmit: {
		description:
			"A form whose submit button shows every state a real one meets: pending while it sends, then sent, partly sent or failed, and what to do about field errors, retries, timeouts, repeats, going offline, rate limits, expired sessions, cancelling and leaving the page. It all runs on the Button's `run`.",
		sections: {
			demo: "Try it",
			how: "How it works",
			validation: "Field errors",
			errors: "Errors and retries",
			timeout: "Slow servers, timeouts and cancel",
			duplicates: "Sending twice",
			offline: "Offline",
			limits: "Rate limits and expired sessions",
			partial: "Partly sent",
			leaving: "Leaving the page",
			code: "The code",
		},
		demo: {
			intro:
				"Pick what the pretend server does, fill in the form and press Send (or Enter). The log underneath shows every request the server got.",
			server: "The server",
			pretendOffline: "Pretend you're offline",
			modes: {
				ok: "Answers",
				partial: "Partly works",
				rejects: "Rejects the email",
				flaky: "Fails once, then answers",
				fails: "Keeps failing",
				slow: "Is too slow",
				limited: "Says: too many requests",
				expired: "Says: session expired",
			},
			name: "Name",
			email: "Email",
			send: "Send",
			sent: "Sent",
			partlySent: "Partly sent",
			failed: "Failed",
			pending: "sending",
			stillSending: "Still sending…",
			wait: "Try again in {seconds} s",
			cancel: "Cancel",
			errors: {
				nameRequired: "Enter your name.",
				emailRequired: "Enter your email address.",
				emailInvalid: "Enter an email address like name@example.com.",
				emailTaken: "This email address is already on the list.",
			},
			thanks: "Thanks, %{name}! Your message was sent.",
			partialWhy: "the confirmation email couldn't be sent",
			partial: "Thanks, %{name}! Your message was sent, but %{why}.",
			cancelled: "Sending cancelled. Press Send to try again.",
			offline: "You're offline. Your message will send by itself when you're back online.",
			timedOut:
				"The server took longer than %{seconds} seconds. Press Send again: if the first try did arrive, it won't be stored twice.",
			limited: "Too many attempts. The button counts down until you can send again.",
			expired: "Your session expired. Your message is still here.",
			logIn: "Log in again",
			loggedIn: "You're logged in again. Press Send.",
			failedAll:
				"Couldn't send after %{tries} tries: the server had an error. Nothing you typed was lost; try again later.",
			logTitle: "What the server received",
			logEmpty: "Nothing yet.",
			log: {
				stored: "%{name}: stored (attempt %{attempt})",
				repeat: "%{name}: a repeat of a stored message, ignored (attempt %{attempt})",
				rejected: "%{name}: rejected, the email is taken (422)",
				error: "%{name}: server error, nothing stored (503, attempt %{attempt})",
				limited: "%{name}: too many requests (429)",
				expired: "%{name}: not logged in (401)",
			},
		},
		how: {
			store:
				"One button store for the submit button: `type: 'submit'` so Enter in a field submits, and labels for each state (`successLabel`, `errorLabel` …).",
			submit:
				"The form's `@submit.prevent` handler checks the fields, then calls `send.run(task)`; `task` does the sending and returns a promise.",
			pending:
				"While `task` runs the button is pending: spinner, label still visible, clicks and Enter ignored. Lock the fields with `<fieldset disabled=send.pending>`; keep the button outside it so it keeps focus.",
			success:
				"When `task` resolves the button shows success (green, checkmark, `successLabel`) for `successDuration` ms, 2000 by default, then goes back to normal.",
		},
		validation: {
			body: "Check the fields before sending, with `noValidate=yes` on the form so your messages replace the browser's: put each message under its field, mark the field with `aria-invalid` and `aria-describedby`, move focus to the first bad one, and don't call `run`. The server can still reject a field (\"Rejects the email\"): throw an error with `fields` (or named `ValidationError`) and `run` puts the button back to normal instead of showing \"Failed\", so the message goes on the field where it belongs. Clear a field's message as soon as it's edited.",
		},
		errors: {
			body: 'If `task` throws or its promise rejects, the button shows the error for `errorDuration` ms: red, an alert icon and `errorLabel`, and `run` passes the error on so you can say what went wrong (keep what was typed). With `retries` it first tries again, after `retryDelay` ms and then twice as long each time, but only for errors worth repeating: network failures and 5xx answers, or any error with `retryable: true`. A rejected request (4xx) fails at once, because it would fail the same way again. "Fails once, then answers" shows a retry that works; "Keeps failing" one that runs out.',
		},
		timeout: {
			body: '`timeout` (ms) gives each attempt a deadline: past it, `run` stops waiting and the button shows the error (an Error named `TimeoutError`). Before that, `slowAfter` and `slowLabel` say "Still sending…", so nobody reloads the page. `send.cancel()` stops the run by hand, for a Cancel button: the button goes back to normal and `run` rejects with an `AbortError`. Both abort the `signal` that `task` gets; pass it to `fetch` so the request stops too.',
		},
		duplicates: {
			body: 'A request that timed out may still have arrived: in the demo, "Is too slow" stores the message after 10 seconds even though the button gave up after 6. If the user then presses Send again, the server would store it twice. Give every message an idempotency key and send it with each request (`Idempotency-Key` header); `run` passes one to `task` (the same for each retry) or takes yours as `run(task, key: key)`. Keep the key until the message is stored and make a new one when the message changes; the server ignores a key it has already stored. Watch the log: the second Send shows a repeat, not a second message.',
		},
		offline: {
			body: "When the browser knows it's offline (`navigator.onLine` is false), `run` fails at once with an `OfflineError` instead of waiting for a timeout, and the button goes back to normal: nothing broke. Say so, keep the message, and send it by itself when the `online` event fires. The demo's \"Pretend you're offline\" does the same: untick it and the waiting message goes.",
		},
		limits: {
			body: 'A 429 answer (too many requests) usually says how long to wait (`Retry-After`). Throw an error with `retryAfter` (seconds) and the button locks itself and counts down in `waitLabel` ("Try again in {seconds} s"). A 401 (session expired) isn\'t a failure of the message: give the error `quiet: true` so the button doesn\'t turn red, keep what was typed, let the user log in again (here: "Log in again"), then send.',
		},
		partial: {
			body: "Sometimes the main thing worked and something else didn't: the message was stored, the confirmation email wasn't. Resolve `task` with `{ warning: … }` and the button shows the warning (yellow, alert icon, `warningLabel`); `run` resolves with your result, so say what didn't work.",
		},
		leaving: {
			body: 'If the page closes with text typed or a send in progress, ask first: a `beforeunload` listener that calls `preventDefault()` makes the browser show its "Leave site?" question. If the form itself goes away (another page in the app), call `send.cancel()` in `unmount` so the request stops; a Button with `action=` does that itself.',
		},
		code: {
			action:
				"For a button that isn't in a form, `action=` does the same in one line: `<Button action=(do(signal) await save(signal)) successLabel='Saved'> \"Save\"`. Don't put `action=` on a `type='submit'` button: the click would also submit the form, so the work would run twice. In a form, use `type: 'submit'` and call `run` from `@submit`, as above; the Button warns in development when both are set.",
		},
	},
	library: {
		loading: "Loading…",
		pending: "pending",
		selected: "selected",
		ago: "ago",
		close: "Close",
		clear: "Remove",
		rejected: "That kind of file can't go here",
		today: "Today",
		goToSelection: "Go to selection",
		previousMonth: "Previous month",
		nextMonth: "Next month",
		previousYear: "Previous year",
		nextYear: "Next year",
		skip: "Skip",
	},
	why: {
		kb: "%{size} kB",
		toc: "On this page",
		hero: {
			eyebrow: "Why simba + Imba",
			title: "Spectrum-quality apps with a fraction of the code.",
			sub: "simba gives you Adobe Spectrum's design and accessibility as Imba components, each with its own store. You write less than in React, ship less than React + React Spectrum, and the hard parts of a button (pending, timeouts, retries, screen-reader announcements) come done.",
			start: "Get started",
			components: "See the components",
			note: "Every number on this page was measured on %{date} with `bun run why:numbers`; the sources are at the end.",
		},
		sections: {
			reasons: "Three reasons to join the pride",
			compare: "Side by side",
			demo: "Try it",
			included: "In the box",
			table: "Compared",
			tradeoffs: "Honest trade-offs",
			start: "Get started",
			sources: "Sources",
			setup: "From zero to a running app",
		},
		reasons: {
			less: {
				title: "Less code",
				body: "Imba compiles to plain JavaScript, with markup, logic and styles in one indented syntax: no JSX, no hooks, no dependency arrays. That flexibility makes new logic and components quick to scaffold: a tag with its state, events and styles is a few lines in one file, so there are fewer lines for the next person to read and understand. Each simba component keeps its data in a typed store you can change from anywhere, and the component follows.",
				proof:
					"A complete counter app with its Express server: %{imbaFiles} files and %{imbaLines} lines in Imba, %{reactFiles} files and %{reactLines} lines in React. A send button that goes pending → done: %{simba} lines with simba, %{rs} with React + React Spectrum.",
			},
			spectrum: {
				title: "Spectrum, built in",
				body: "Components use Adobe Spectrum's own CSS and design tokens, converted to Imba, so they look and behave like Spectrum in light, dark and high contrast. Focus rings, live regions and reduced motion come with them, and axe checks every docs page.",
				proof:
					"This page is built from simba's Button and Spectrum tokens. Switch the theme in the header or in the demo below and everything follows.",
			},
			light: {
				title: "Light where it counts",
				body: "Imba has no virtual DOM: it compiles tag trees into a memoized DOM and touches only what changed. Its own bundler keeps only the runtime you use: in the counter app that's about as much as Svelte, half of Vue and a fifth of React; only Solid ships less. simba brings Spectrum's CSS per component, not the whole library.",
				proof:
					"The counter app ships %{imbaSize} of JS with Imba and %{reactSize} with React (gzip). The send button app downloads %{simbaSize} (JS + CSS) with simba and %{rsSize} with React + React Spectrum: %{saved}% less.",
			},
		},
		compare: {
			intro:
				"The same feature both ways: a Spectrum button that shows a spinner while it sends, then “Sent” with a checkmark or “Failed” with an alert, gives up after %{seconds} seconds and tells screen readers the outcome. Both files compile and run; they are the ones measured on this page.",
			simba: "Imba + simba",
			react: "React + React Spectrum",
			lines: "%{count} lines",
			note: "To be fair: the React file is a component you write once and then reuse. simba's Button has it built in, plus retries, a “Still sending…” label, rate limits, offline handling and cancel, each of which would be more React code.",
		},
		demo: {
			intro:
				"The real Button, not a picture of one. Choose what the pretend server does, press the button, and try it in dark mode.",
			outcome: "The server",
			outcomes: {
				success: "Answers",
				error: "Fails",
				timeout: "Never answers (gives up after %{seconds} s)",
			},
			variant: "Variant",
			treatment: "Treatment",
			theme: "Theme",
			send: "Send",
			sending: "Sending…",
			sent: "Sent",
			failed: "Failed",
			code: "This button in code",
		},
		included: {
			stores: {
				title: "A store per component",
				body: "Each component's data lives in a mobx-state-tree store. Set it from attributes, from code or from another component, and the component follows.",
			},
			states: {
				title: "Pending, success, error",
				body: "`action=` runs your function with the button pending, then shows the outcome. Retries, timeouts, “Still sending…”, rate limits and cancel are options, not code you write.",
			},
			a11y: {
				title: "Accessibility",
				body: "Outcomes are announced through live regions, high contrast and reduced motion are handled, and axe checks every docs page and tab.",
			},
			i18n: {
				title: "Docs in 5 languages",
				body: "These docs are in English, German, Spanish, Japanese and Chinese, with type settings for Chinese, Japanese and Korean. Pick one in the header.",
			},
			playground: {
				title: "The playground",
				body: "Every component page has a live preview, its options, a two-way code editor and Spectrum's `--mod-*` overrides.",
			},
			types: {
				title: "Typed stores",
				body: "`bun run types` writes TypeScript types for every store, so editors complete the options and catch typos.",
			},
			tests: {
				title: "Tests",
				body: "Unit tests, end-to-end tests in Chromium, axe, and color snapshots in light, dark and Express catch regressions before they ship.",
			},
		},
		table: {
			caption:
				"The first three rows are our measurements of the same counter app with an Express server, each built with the framework's own toolchain (`tools/why/setup`); the rest comes from each project's documentation, linked under Sources.",
			what: "What",
			frameworks: {
				imba: "Imba + simba",
				react: "React",
				vue: "Vue",
				svelte: "Svelte",
				solid: "Solid",
			},
			rows: {
				files: "Counter app, files",
				lines: "Counter app, lines",
				size: "Counter app, JS (gzip)",
				rendering: "How the page updates",
				styling: "Styling",
				state: "State",
				learning: "Learning curve",
				ecosystem: "Ecosystem",
			},
			cells: {
				imba: {
					rendering: "Memoized DOM, compiled; no virtual DOM",
					styling: "`css` in tags, scoped to the file or tag, with shorthands",
					state: "Plain fields; a typed store per simba component",
					learning: "New syntax, JavaScript's semantics",
					ecosystem: "Small; plain JavaScript packages work",
				},
				react: {
					rendering: "Re-renders components, then commits the changes to the DOM",
					styling: "Your choice: CSS modules, CSS-in-JS, Tailwind …",
					state: "Hooks; Redux, Zustand … for more",
					learning: "JSX is quick; hooks, effects and memoizing take longer",
					ecosystem: "The largest",
				},
				vue: {
					rendering: "Virtual DOM, optimized by its template compiler",
					styling: "Scoped `<style>` in single-file components",
					state: "Reactive refs; Pinia",
					learning: "Gentle; templates are HTML",
					ecosystem: "Large",
				},
				svelte: {
					rendering: "Compiled to direct DOM updates",
					styling: "Scoped `<style>` in components",
					state: "Runes (`$state`) and stores",
					learning: "Gentle; close to HTML",
					ecosystem: "Medium and growing",
				},
				solid: {
					rendering: "Fine-grained signals; no virtual DOM",
					styling: "Your choice",
					state: "Signals and stores",
					learning: "JSX like React, but components run once",
					ecosystem: "Small",
				},
			},
		},
		tradeoffs: {
			intro: "simba is young and Imba isn't React. Here is what that costs you, and what to do about it.",
			ecosystem: {
				title: "A smaller ecosystem and community",
				body: "Fewer tutorials, fewer answers online, fewer people who have hit your bug before.",
				fix: "What to do: Imba compiles to JavaScript and imports any npm package that doesn't need React (dates, charts, validation). Keep `COMPONENT_NOTES.md` and these docs close, and ask Imba's community on Discord.",
			},
			alpha: {
				title: "Imba 2 is still an alpha",
				body: "Imba 2 has shipped as 2.0.0-alpha releases since 2019; this repo uses %{version}. A release can change things.",
				fix: "What to do: pin the exact version, as this repo does, and upgrade on purpose. The unit, end-to-end, axe and color snapshot tests show what changed.",
			},
			hiring: {
				title: "Hiring",
				body: "Few developers have Imba on their CV.",
				fix: "What to do: hire JavaScript developers. Imba keeps JavaScript's semantics, so what's new is the syntax and the tags. Pair on the first component; the recipe in `COMPONENT_NOTES.md` keeps every new one consistent.",
			},
			libraries: {
				title: "Fewer ready-made components",
				body: "simba has %{count} components today (Button, Icon, ProgressCircle). React has whole libraries of data grids, date pickers and rich-text editors.",
				fix: "What to do: wrap a plain JavaScript library or a web component in a tag, or add a component with `bun run new <name>`, which writes the tag, store, styles, docs and preview.",
			},
			react: {
				title: "When React is still the better choice",
				body: "Pick React if you share code with React Native, already have a large React codebase, need a React-only library at the core of your app, or want a framework such as Next.js for server rendering. simba fits new web apps where a small team values less code and Spectrum's design.",
			},
		},
		start: {
			intro:
				"simba is on GitHub Packages. Point the @illogikal scope at it (the guide shows how), install it under its plain name and render your first button:",
			more: "The [Get started](/get-started) guide covers the registry token, the Bun plugin, the theme and icons.",
		},
		sources: {
			measured:
				"Our numbers: `bun run why:numbers` installs and builds every setup in `tools/why/setup` with its framework's own toolchain, and bundles the send buttons with Bun (minified, production build); sizes are gzip level 9; last run on %{date}. The send button with simba is bundled with Bun, which still includes Imba's whole runtime; Imba's own build would be smaller. simba's icons load as small SVG files when shown and aren't counted. The sample files are written compactly and not run through a formatter; Prettier would make the React ones longer.",
			docs: "These docs themselves, five languages and all, are %{js} of JS and %{css} of CSS (gzip); the code editor loads only on the pages that use it.",
			links: {
				imbaRendering: "Imba: rendering and the memoized DOM",
				imbaCss: "Imba: styling",
				imbaVersions: "Imba's releases on npm",
				react: "React: render and commit",
				vue: "Vue: rendering mechanism",
				svelte: "Svelte: overview",
				solid: "Solid: intro to reactivity",
				spectrum: "Adobe Spectrum design system",
				npmtrends: "npm downloads compared, live (npm trends)",
				imbaFullStack: "Imba: full-stack apps with Express",
				vite: "Vite: getting started",
				express: "Express",
			},
		},
		setup: {
			intro:
				"The whole app, server included: a click counter served by Express, set up the way each framework recommends. Imba builds the server and the client with one tool; the others use Vite with the framework's plugin. These are all the files you write, and all of them build and run.",
			compareWith: "Compare with",
			summary: "%{files} files · %{lines} lines · %{size} of JS",
			dev: "In development, `imba -w server.imba` runs Express and rebuilds the client in one process. With Vite you run its dev server next to Express, or add Vite's middleware mode to the server, which is more code.",
		},
	},
	showcase: {
		title: "Showcase",
		description:
			"Whole screens built from simba components: a sign-in page, a mail client, a dashboard, a checkout and more. Each template is a folder of its own under src/showcase, with its own store, so you can read one and copy it.",
		lines: {
			one: "Implemented in %{count} line of code",
			other: "Implemented in %{count} lines of code",
		},
		view: "Showing",
		views: {
			preview: "Preview",
			code: "Code",
		},
		sourceFiles: "Files",
		copy: "Copy",
		copied: "Copied",
		loading: "Loading the code…",
		tabs: {
			login: "Login",
			mail: "Mail",
			dashboard: "Dashboard",
			cards: "Cards",
			playground: "Playground",
			forms: "Forms",
			music: "Music",
			checkout: "Checkout",
			files: "File browser",
			admin: "Admin table",
			settings: "Settings",
		},
		login: {
			brandTitle: "Acme Studio",
			brandQuote:
				"“This library has saved me countless hours of work and helped me deliver stunning designs to my clients faster than ever before.”",
			brandAuthor: "Sofia Davis",
			title: "Sign in",
			subtitle: "Enter your email and password to sign in to your account.",
			email: "Email",
			emailPlaceholder: "name@example.com",
			password: "Password",
			passwordHelp: "At least 8 characters.",
			remember: "Keep me signed in",
			forgot: "Forgot your password?",
			signIn: "Sign in",
			signedIn: "Signed in",
			noAccount: "Don't have an account?",
			signUp: "Sign up",
			welcomeTitle: "Welcome back",
			welcome: "You are signed in as %{email}.",
			signOut: "Sign out",
			errors: {
				emailEmpty: "Enter your email address.",
				emailInvalid: "That doesn't look like an email address.",
				passwordShort: "The password needs at least 8 characters.",
			},
		},
		mail: {
			panes: "Folders, messages and the open message",
			account: "Account",
			accounts: {
				work: "alicia@example.com",
				personal: "alicia.koch@example.net",
			},
			folders: {
				label: "Folders",
				inbox: "Inbox",
				drafts: "Drafts",
				sent: "Sent",
				junk: "Junk",
				trash: "Trash",
				archive: "Archive",
			},
			categories: {
				label: "Categories",
				social: "Social",
				updates: "Updates",
				forums: "Forums",
				shopping: "Shopping",
				promotions: "Promotions",
			},
			show: "Show",
			all: "All mail",
			unread: "Unread",
			unreadCount: {
				one: "%{count} unread",
				other: "%{count} unread",
			},
			search: "Search mail",
			empty: "No messages here.",
			noneOpen: "No message open",
			noneOpenHint: "Pick a message from the list to read it.",
			replyTo: "Reply-To: %{address}",
			replyLabel: "Reply to %{name}",
			mute: "Mute this thread",
			send: "Send",
			sent: "Sent",
			actions: {
				label: "Message",
				respond: "Respond",
				archive: "Archive",
				junk: "Move to junk",
				trash: "Move to trash",
				snooze: "Snooze",
				reply: "Reply",
				forward: "Forward",
				unread: "Mark as unread",
			},
			tags: {
				meeting: "meeting",
				work: "work",
				important: "important",
				personal: "personal",
				budget: "budget",
			},
			messages: {
				m1: {
					from: "William Smith",
					address: "williamsmith@example.com",
					subject: "Meeting tomorrow",
					body: "Hi, let's have a meeting tomorrow to discuss the project. I've been reviewing the details and have some ideas I'd like to share.",
					full: "Hi, let's have a meeting tomorrow to discuss the project. I've been reviewing the details and have some ideas I'd like to share. It's crucial that we align on our next steps to ensure the project's success.\n\nPlease come prepared with any questions or insights you may have. Looking forward to our meeting!\n\nBest regards, William",
				},
				m2: {
					from: "Alice Smith",
					address: "alicesmith@example.com",
					subject: "Re: Project update",
					body: "Thank you for the project update. It looks great! I've gone through the report, and the progress is impressive.",
					full: "Thank you for the project update. It looks great! I've gone through the report, and the progress is impressive. The team has done a fantastic job, and I appreciate the hard work everyone has put in.\n\nI have a few minor suggestions that I'll include in the attached document. Let's discuss them during our next meeting.\n\nKeep up the excellent work!\n\nBest regards, Alice",
				},
				m3: {
					from: "Bob Johnson",
					address: "bobjohnson@example.com",
					subject: "Weekend plans",
					body: "Any plans for the weekend? I was thinking of going hiking in the nearby mountains. It's been a while since we had some outdoor fun.",
					full: "Any plans for the weekend? I was thinking of going hiking in the nearby mountains. It's been a while since we had some outdoor fun.\n\nIf you're interested, let me know, and we can plan the details. It'll be a great way to unwind and enjoy nature.\n\nLooking forward to your response!\n\nBest, Bob",
				},
				m4: {
					from: "Emily Davis",
					address: "emilydavis@example.com",
					subject: "Re: Question about the budget",
					body: "I have a question about the budget for the upcoming project. It seems like there's a discrepancy in the allocation of resources.",
					full: "I have a question about the budget for the upcoming project. It seems like there's a discrepancy in the allocation of resources.\n\nI've reviewed the budget report and identified a few areas where we might be able to optimize our spending without compromising the project's quality.\n\nI've attached a detailed analysis for your reference. Let's discuss this further in our next meeting.\n\nThanks, Emily",
				},
				m5: {
					from: "Michael Wilson",
					address: "michaelwilson@example.com",
					subject: "Important announcement",
					body: "I have an important announcement to make during our team meeting. It pertains to a strategic shift in our approach to the upcoming product launch.",
					full: "I have an important announcement to make during our team meeting. It pertains to a strategic shift in our approach to the upcoming product launch. We've received valuable feedback from our beta testers, and I believe it's time to make some adjustments.\n\nYour input and support will be crucial to the success of this launch. Please plan to attend the meeting.\n\nBest regards, Michael",
				},
				m6: {
					from: "Sarah Brown",
					address: "sarahbrown@example.com",
					subject: "Re: Feedback on the proposal",
					body: "Thank you for your feedback on the proposal. It looks great! I'm pleased to hear that you found it promising.",
					full: "Thank you for your feedback on the proposal. It looks great! I'm pleased to hear that you found it promising.\n\nThe team worked diligently to address all the key points you raised, and I believe we now have a strong foundation for the project.\n\nI've attached the revised proposal for your review. Please let me know if you have any further comments or suggestions.\n\nBest regards, Sarah",
				},
				m7: {
					from: "David Lee",
					address: "davidlee@example.com",
					subject: "New project idea",
					body: "I have an exciting new project idea to discuss with you. It involves expanding our services to target a niche market.",
					full: "I have an exciting new project idea to discuss with you. It involves expanding our services to target a niche market that has shown considerable growth in recent months.\n\nI've prepared a detailed proposal outlining the potential benefits and the strategy for execution. Let's schedule a meeting to go over it.\n\nBest, David",
				},
				m8: {
					from: "Olivia Wilson",
					address: "oliviawilson@example.com",
					subject: "Vacation plans",
					body: "Let's plan our vacation for next month. What do you think? I've been thinking of visiting a tropical paradise.",
					full: "Let's plan our vacation for next month. What do you think? I've been thinking of visiting a tropical paradise, and I've put together some destination options.\n\nI believe it's time for us to unwind and recharge. Please take a look at the options and let me know your preferences. We can start making arrangements once we decide.\n\nCheers, Olivia",
				},
			},
		},
		dashboard: {
			title: "Dashboard",
			team: "Team",
			teams: {
				acme: "Acme Inc.",
				monsters: "Monsters Ltd.",
			},
			nav: "Sections",
			sections: {
				overview: "Overview",
				customers: "Customers",
				products: "Products",
				settings: "Settings",
			},
			search: "Search",
			range: "Dates",
			download: "Download",
			tabs: {
				overview: "Overview",
				analytics: "Analytics",
				reports: "Reports",
				notifications: "Notifications",
			},
			kpi: {
				revenue: "Total revenue",
				revenueChange: "+20.1% from last period",
				subscriptions: "Subscriptions",
				subscriptionsChange: "+180.1% from last period",
				sales: "Sales",
				salesChange: "+19% from last period",
				active: "Active now",
				activeChange: "+201 since last hour",
			},
			chart: {
				title: "Revenue over time",
				soon: "A chart goes here.",
				todo: "simba has no chart component yet; it is on the to-do list.",
			},
			recent: {
				title: "Recent sales",
				subtitle: {
					one: "You made %{count} sale this month.",
					other: "You made %{count} sales this month.",
				},
			},
			people: {
				you: "Alicia Koch",
				olivia: "Olivia Martin",
				jackson: "Jackson Lee",
				isabella: "Isabella Nguyen",
				william: "William Kim",
				sofia: "Sofia Davis",
			},
			emails: {
				olivia: "olivia.martin@email.com",
				jackson: "jackson.lee@email.com",
				isabella: "isabella.nguyen@email.com",
				william: "will@email.com",
				sofia: "sofia.davis@email.com",
			},
			sources: {
				title: "Where visitors came from",
				search: "Search engines",
				direct: "Direct",
				social: "Social media",
				email: "Email",
			},
			reports: {
				title: "Reports",
				name: "Report",
				period: "Period",
				size: "Size",
				items: {
					monthly: "Monthly revenue",
					quarterly: "Quarterly summary",
					churn: "Customer churn",
					tax: "Sales tax",
				},
				periods: {
					monthly: "November",
					quarterly: "Q3",
					churn: "Last 90 days",
					tax: "This year",
				},
			},
			notes: {
				markRead: "Mark as read",
				done: "Read",
				payout: {
					title: "Payout sent",
					text: "$12,340.00 is on its way to your bank account.",
				},
				refund: {
					title: "Refund requested",
					text: "Jackson Lee asked for a refund on order #3021.",
				},
				failed: {
					title: "Payment failed",
					text: "A card was declined for the Pro plan renewal.",
				},
				signup: {
					title: "New sign-up",
					text: "Isabella Nguyen started a free trial.",
				},
			},
		},
		cards: {
			email: "Email",
			emailPlaceholder: "m@example.com",
			password: "Password",
			continue: "Continue",
			cancel: "Cancel",
			signup: {
				title: "Create an account",
				subtitle: "Enter your email below to create your account.",
				github: "GitHub",
				google: "Google",
				or: "Or continue with",
				create: "Create account",
			},
			payment: {
				title: "Payment method",
				subtitle: "Add a new payment method to your account.",
				method: "Pay with",
				card: "Card",
				paypal: "PayPal",
				apple: "Apple Pay",
				name: "Name on the card",
				number: "Card number",
				month: "Month",
				year: "Year",
				cvc: "CVC",
			},
			team: {
				title: "Team members",
				subtitle: "Invite your team members to collaborate.",
				role: "Role",
			},
			roles: {
				owner: "Owner",
				member: "Member",
				billing: "Billing",
				viewer: "Viewer",
			},
			share: {
				title: "Share this document",
				subtitle: "Anyone with the link can view this document.",
				link: "Link",
				copy: "Copy link",
				copied: "Copied",
				people: "People with access",
				access: "Access",
			},
			access: {
				edit: "Can edit",
				view: "Can view",
			},
			people: {
				sofia: "Sofia Davis",
				jackson: "Jackson Lee",
				isabella: "Isabella Nguyen",
				olivia: "Olivia Martin",
			},
			emails: {
				sofia: "m@example.com",
				jackson: "p@example.com",
				isabella: "i@example.com",
				olivia: "o@example.com",
			},
			issue: {
				title: "Report an issue",
				subtitle: "What area are you having problems with?",
				area: "Area",
				level: "Severity",
				subject: "Subject",
				subjectPlaceholder: "I need help with…",
				description: "Description",
				descriptionPlaceholder: "Please include all the information you can.",
				submit: "Submit",
				sent: "Sent",
			},
			areas: {
				team: "Team",
				billing: "Billing",
				account: "Account",
				deployments: "Deployments",
				support: "Support",
			},
			levels: {
				"1": "Severity 1 (highest)",
				"2": "Severity 2",
				"3": "Severity 3",
				"4": "Severity 4 (lowest)",
			},
			cookies: {
				title: "Cookie settings",
				subtitle: "Manage your cookie settings here.",
				save: "Save preferences",
				necessary: {
					title: "Strictly necessary",
					text: "These cookies are essential to use the website and its features.",
				},
				functional: {
					title: "Functional cookies",
					text: "These cookies let the website provide personalized functionality.",
				},
				performance: {
					title: "Performance cookies",
					text: "These cookies help to improve the performance of the website.",
				},
			},
			notify: {
				title: "Notifications",
				subtitle: "Choose what you want to be notified about.",
				everything: {
					title: "Everything",
					text: "Email digest, mentions and all activity.",
				},
				available: {
					title: "Available",
					text: "Only mentions and comments.",
				},
				ignoring: {
					title: "Ignoring",
					text: "Turn off all notifications.",
				},
			},
			repo: {
				title: "simba",
				subtitle: "Spectrum components for Imba, each with a store you can drive from anywhere.",
				language: "Imba",
				stars: "stars",
				updated: "Updated December 2026",
				star: "Star",
				starred: "Starred",
			},
		},
		playground: {
			title: "Playground",
			preset: "Preset",
			presetPlaceholder: "Load a preset…",
			save: "Save",
			viewCode: "View code",
			share: "Share",
			more: "More",
			menu: {
				filters: "Content filter preferences",
				delete: "Delete preset",
			},
			instruction: "Instruction",
			instructionPlaceholder: {
				insert: "What should go in the middle?",
				edit: "Fix the grammar.",
			},
			text: "Your text",
			textPlaceholder: "Write a tagline for an ice cream shop.",
			submit: "Submit",
			done: "Done",
			undo: "Undo the last run",
			mode: "Mode",
			modes: {
				complete: "Complete",
				insert: "Insert",
				edit: "Edit",
			},
			model: "Model",
			models: {
				large: "Large",
				medium: "Medium",
				small: "Small",
				code: "Code",
			},
			settings: {
				temperature: {
					label: "Temperature",
					help: "Lower values make the output more focused and repeatable; higher ones make it more varied.",
				},
				maxLength: {
					label: "Maximum length",
					help: "The most tokens a run may add. A token is about three quarters of a word.",
				},
				topP: {
					label: "Top P",
					help: "Only the likeliest words whose chances add up to this share are considered for the next one.",
				},
			},
			presetNames: {
				grammar: "Grammatical standard English",
				tweet: "Tweet classifier",
				summary: "Summarize for a second grader",
				translate: "Translate to French",
			},
			presets: {
				grammar: {
					text: "She no went to the market.",
					instruction: "Correct this to standard English.",
				},
				tweet: {
					text: "Decide whether a tweet's sentiment is positive, neutral or negative.\n\nTweet: I loved the new Batman movie!\nSentiment:",
					instruction: "Classify the sentiment.",
				},
				summary: {
					text: "Jupiter is the fifth planet from the Sun and the largest in the Solar System.",
					instruction: "Summarize this for a second grader.",
				},
				translate: {
					text: "What rooms do you have available?",
					instruction: "Translate this into French.",
				},
			},
			reply: {
				default:
					"Scoops of happiness, served daily. Every cone is made by hand, with fruit from the farm down the road and nothing you can't pronounce.",
				grammar: "She did not go to the market.",
				tweet: "Positive",
				summary:
					"Jupiter is the biggest planet near us. It is so big that more than a thousand Earths could fit inside it!",
				translate: "Quelles chambres avez-vous de disponibles ?",
			},
		},
		forms: {
			title: "Settings",
			subtitle: "Manage your account settings and set e-mail preferences.",
			saved: "Saved",
			profile: {
				title: "Profile",
				subtitle: "This is how others will see you on the site.",
				username: "Username",
				usernameHelp: "Your public display name. You can change it once every 30 days.",
				email: "Email",
				emailPlaceholder: "Pick a verified address",
				emailHelp: "You can manage verified addresses in your email settings.",
				bio: "Bio",
				bioPlaceholder: "Tell us a little bit about yourself",
				urls: "URLs",
				urlNumber: "URL %{number}",
				addUrl: "Add URL",
				save: "Update profile",
			},
			addresses: {
				m: "m@example.com",
				google: "m@google.com",
				support: "m@support.com",
			},
			account: {
				title: "Account",
				subtitle: "Update your account settings. Set your preferred language and timezone.",
				name: "Name",
				birthday: "Date of birth",
				birthdayHelp: "Your date of birth is used to calculate your age.",
				language: "Language",
				save: "Update account",
			},
			languages: {
				en: "English",
				de: "Deutsch",
				es: "Español",
				ja: "日本語",
				zh: "中文",
			},
			appearance: {
				title: "Appearance",
				subtitle: "Customize the appearance of the app. Switch between day and night themes.",
				font: "Font",
				fontHelp: "Set the font you want to use in the dashboard.",
				theme: "Theme",
				light: "Light",
				dark: "Dark",
				save: "Update preferences",
			},
			fonts: {
				inter: "Inter",
				manrope: "Manrope",
				system: "System",
			},
			notifications: {
				title: "Notifications",
				subtitle: "Configure how you receive notifications.",
				notifyAbout: "Notify me about…",
				notify: {
					all: "All new messages",
					mentions: "Direct messages and mentions",
					nothing: "Nothing",
				},
				emails: "Email notifications",
				topics: {
					communication: {
						title: "Communication emails",
						text: "Receive emails about your account activity.",
					},
					marketing: {
						title: "Marketing emails",
						text: "Receive emails about new products, features, and more.",
					},
					social: {
						title: "Social emails",
						text: "Receive emails for friend requests, follows, and more.",
					},
					security: {
						title: "Security emails",
						text: "Receive emails about your account activity and security.",
					},
				},
				mobile: "Use different settings for my mobile devices",
				save: "Update notifications",
			},
			display: {
				title: "Display",
				subtitle: "Turn items on or off to control what's displayed in the app.",
				sidebar: "Select the items you want to display in the sidebar.",
				items: {
					recents: "Recents",
					home: "Home",
					applications: "Applications",
					desktop: "Desktop",
					downloads: "Downloads",
					documents: "Documents",
				},
				save: "Update display",
			},
			errors: {
				usernameShort: "Username must be at least 2 characters.",
				usernameLong: "Username must not be longer than 30 characters.",
				emailMissing: "Please select an email to display.",
				nameMissing: "Enter your name.",
				urlInvalid: "Please enter a valid URL.",
			},
		},
		music: {
			library: "Library",
			discover: "Discover",
			playlists: "Playlists",
			pages: {
				listenNow: "Listen now",
				browse: "Browse",
				radio: "Radio",
				playlists: "Playlists",
				songs: "Songs",
				madeForYou: "Made for you",
				artists: "Artists",
				albums: "Albums",
			},
			lists: {
				recentlyAdded: "Recently added",
				recentlyPlayed: "Recently played",
				topSongs: "Top songs",
				topAlbums: "Top albums",
				topArtists: "Top artists",
				discography: "Logic discography",
				bedtime: "Bedtime beats",
				happy: "Feeling happy",
			},
			tabsLabel: "What to play",
			tabs: {
				music: "Music",
				podcasts: "Podcasts",
				live: "Live",
			},
			add: "Add music",
			listenNow: "Listen now",
			topPicks: "Top picks for you. Updated daily.",
			madeForYou: "Made for you",
			personal: "Your personal playlists. Updated daily.",
			like: "Like",
			player: "Now playing",
			albums: {
				moonlit: {
					title: "Moonlit Serenade",
					artist: "Luna Melody",
				},
				echoes: {
					title: "Echoes of the Future",
					artist: "The Harmonic Shift",
				},
				neon: {
					title: "Neon Dreamscape",
					artist: "DJ Pulsewave",
				},
				rhythms: {
					title: "Rhythms of the Heart",
					artist: "Sylvia Keys",
				},
				whispers: {
					title: "Whispers in the Wind",
					artist: "Crimson Strings",
				},
				timeless: {
					title: "Timeless Journey",
					artist: "Echoes & Keys",
				},
			},
			mixes: {
				thinking: {
					title: "Thinking Components",
					artist: "Lofi Lounge",
				},
				focus: {
					title: "Functional Fury",
					artist: "The Stateful Band",
				},
				reading: {
					title: "React Rendezvous",
					artist: "Async Ensemble",
				},
				travel: {
					title: "Stateful Symphony",
					artist: "The Hooks Collective",
				},
				sleep: {
					title: "Async Awakenings",
					artist: "Promise Trio",
				},
				workout: {
					title: "The Art of Reusability",
					artist: "Modular Melodies",
				},
			},
		},
		checkout: {
			title: "Checkout",
			steps: {
				cart: "Basket",
				shipping: "Delivery",
				payment: "Payment",
				review: "Review",
			},
			back: "Back",
			continue: "Continue",
			products: {
				vinyl: {
					name: "Moonlit Serenade, on vinyl",
					detail: "Luna Melody · 180 g pressing",
				},
				headphones: {
					name: "Studio headphones",
					detail: "Closed-back · cable included",
				},
				poster: {
					name: "Tour poster",
					detail: "A2 · signed by the band",
				},
			},
			cart: {
				title: "Your basket",
				quantity: "Quantity",
				remove: "Remove from the basket",
				empty: "Your basket is empty",
				emptyHint: "Whatever you add will wait for you here.",
			},
			shipping: {
				title: "Where should it go?",
				address: "Delivery address",
				delivery: "Delivery",
				standard: "Standard, 3–5 working days",
				express: "Express, next working day",
			},
			payment: {
				title: "How would you like to pay?",
				with: "Pay with",
				iban: "Bank transfer (IBAN)",
				card: "Card",
				holder: "Account holder",
				ibanLabel: "IBAN",
				ibanPlaceholder: "DE89 3704 0044 0532 0130 00",
				ibanHelp: "Checked as you type; spaces are optional.",
				ibanErrors: {
					empty: "Enter your IBAN.",
					country: "An IBAN starts with a country code this form doesn't know.",
					length: "That's not the right length for an IBAN from this country.",
					shape: "Part of this IBAN isn't in the shape its country uses.",
					checksum: "The check digits don't match: one of the characters is probably mistyped.",
				},
				cardTitle: "Card details come next",
				cardText: "You'll enter them on your bank's own page after placing the order.",
			},
			review: {
				title: "Check your order",
				shipTo: "Delivering to",
				delivery: "Delivery",
				payment: "Payment",
				place: "Place order · %{total}",
				placed: "Ordered",
			},
			summary: {
				title: "Order summary",
				items: {
					one: "%{count} item",
					other: "%{count} items",
				},
				shipping: "Delivery",
				free: "Free",
				tax: "Tax",
				total: "Total",
				freeShipping: "Free delivery",
				toGo: "%{amount} to go",
				freeShippingDone: "Your delivery is free.",
			},
			done: {
				title: "Thank you for your order",
				text: "Order %{number} is confirmed. We'll email you when it ships.",
				again: "Start again",
			},
		},
		files: {
			where: "Where you are",
			root: "Files",
			search: "Search this folder",
			view: "View",
			views: {
				list: "List",
				grid: "Grid",
				columns: "Columns",
			},
			contents: "What this folder holds",
			folders: {
				label: "Folders",
				projects: "Projects",
				brand: "Brand",
				website: "Website",
				photos: "Photos",
				music: "Music",
				documents: "Documents",
			},
			items: {
				one: "%{count} item",
				other: "%{count} items",
			},
			kind: "Kind",
			kinds: {
				folder: "Folder",
				file: "Document",
				image: "Image",
				sound: "Sound",
			},
			size: "Size",
			changed: "Changed",
			download: "Download",
			share: "Share",
			nothingPicked: "Nothing picked",
			nothingPickedHint: "Pick a file to see what it is.",
			empty: "Nothing here",
			emptyHint: "This folder is empty, or nothing in it matches the search.",
			drop: "Drop files here",
			dropHint: "Or press to pick them. They are added to the folder you are in.",
		},
		admin: {
			title: "Users",
			subtitle: {
				one: "%{count} person has access to this workspace.",
				other: "%{count} people have access to this workspace.",
			},
			invite: "Invite people",
			search: "Search",
			searchPlaceholder: "Name or email",
			filterRoles: "Role",
			filterStatus: "Status",
			columns: {
				email: "Email",
				name: "Name",
				role: "Role",
				status: "Status",
				seen: "Last seen",
			},
			roles: {
				admin: "Admin",
				editor: "Editor",
				viewer: "Viewer",
			},
			statuses: {
				active: "Active",
				invited: "Invited",
				suspended: "Suspended",
			},
			online: "Online now",
			showing: "%{from}–%{to} of %{count}",
			pages: "Pages",
			empty: "No one matches",
			emptyHint: "Try another name, or clear the filters.",
			bulk: "With the people ticked",
			selected: {
				one: "%{count} selected",
				other: "%{count} selected",
			},
			setRole: "Change role",
			suspend: "Suspend",
			activate: "Activate",
			remove: "Remove",
			people: {
				"olivia-martin": "Olivia Martin",
				"jackson-lee": "Jackson Lee",
				"isabella-nguyen": "Isabella Nguyen",
				"william-kim": "William Kim",
				"sofia-davis": "Sofia Davis",
				"liam-chen": "Liam Chen",
				"emma-garcia": "Emma Garcia",
				"noah-patel": "Noah Patel",
				"ava-rossi": "Ava Rossi",
				"lucas-muller": "Lucas Müller",
				"mia-tanaka": "Mia Tanaka",
				"ethan-novak": "Ethan Novak",
				"amelia-silva": "Amelia Silva",
				"james-okafor": "James Okafor",
				"harper-jensen": "Harper Jensen",
				"henry-dubois": "Henry Dubois",
				"ella-kowalski": "Ella Kowalski",
				"leo-moreau": "Léo Moreau",
			},
		},
		settings: {
			title: "Workspace",
			save: "Save changes",
			saved: "Saved",
			general: {
				title: "General",
				subtitle: "The workspace's name and the time zone its dates are shown in.",
				name: "Workspace name",
				namePlaceholder: "Acme Studio",
				timezone: "Time zone",
			},
			appearance: {
				title: "Appearance",
				subtitle: "How the workspace looks to everyone in it. The preview follows as you change things.",
				accent: "Accent color",
				accentHelp: "Buttons, links and the selected item in a list are drawn in this color.",
				font: "Typeface",
				fontHelp: "The family the workspace's text is set in. Pick a design token or type any CSS font stack.",
				spacing: "Spacing",
				spacingHelp: "The room between things on a page. Bigger feels calmer; smaller fits more on the screen.",
				radius: "Corner radius",
				radiusHelp: "How round the corners of cards and buttons are, in pixels.",
				compact: "Compact layout",
				motion: "Reduce motion",
				preview: "Preview",
				reset: "Back to the defaults",
				sampleName: "Sofia Davis",
				sampleRole: "Design lead",
				sampleText: "The spring campaign is ready for review. Have a look before Friday?",
				sampleAction: "Review",
				sampleSecondary: "Later",
			},
			notifications: {
				title: "Notifications",
				subtitle: "What the workspace tells you about, and when.",
				channels: {
					email: "Email me about activity",
					push: "Push notifications on this device",
					digest: "A weekly digest",
					mentions: "Tell me when someone mentions me",
				},
				quiet: "Quiet hours",
				hours: "Send notifications between",
				hoursText: "Outside %{from}:00–%{to}:00 they wait until morning.",
			},
		},
	},
};
