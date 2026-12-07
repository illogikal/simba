/**
 * 中文(简体)。翻译自 locales/en.ts;键名和 `%{…}` 占位符保持一致(详见该文件及
 * ../index.ts)。`one`/`other` 为复数形式(中文不区分,两者取值相同)。`code` 和
 * [link](/path) 由 docs/rich.imba 渲染,请原样保留。
 */
import type { Messages } from "../index";

const zh: Messages = {
	guides: {
		getStarted: "快速入门",
		preview: "组件预览",
		variables: "CSS 变量",
		colors: "色彩工作室",
	},
	app: {
		pageTitle: "%{name} · imba-spectrum-next",
		components: "组件",
		guides: "指南",
		siteNav: "站点",
		home: {
			description:
				"采用 Adobe Spectrum 风格的 Imba 组件。每个组件由三个 Imba 文件组成:标签、复制到 Imba 中的 Spectrum CSS(.styles.imba),以及包含其全部数据的 mobx-state-tree store(.store.imba)。这里的页面提供实时预览、选项、双向代码编辑器、API 以及 Spectrum 的 --mod-* 覆盖项。",
			useComponent: "使用一个组件",
		},
		notFound: {
			title: "未找到",
			body: "%{path} 没有对应的页面。",
			back: "返回概览",
		},
	},
	vision: {
		none: "正常",
		protanopia: "红色盲",
		protanomaly: "红色弱",
		deuteranopia: "绿色盲",
		deuteranomaly: "绿色弱",
		tritanopia: "蓝色盲",
		tritanomaly: "蓝色弱",
		achromatopsia: "全色盲",
	},
	docPage: {
		tabs: {
			options: "选项",
			code: "代码",
			api: "API",
			mods: "Mods",
		},
		backgrounds: {
			auto: "自动",
			default: "页面",
			light: "浅色",
			dark: "深色",
			checker: "棋盘格",
		},
		previewRegion: "%{name} 预览",
		preset: "预设",
		custom: "自定义",
		background: "背景",
		vision: "视觉",
		linkCopied: "链接已复制",
		copyLink: "复制链接",
		reset: "重置",
		noPreview: "%{id} 没有预览。",
		sections: "文档部分",
		code: {
			problems: {
				one: "%{count} 个问题 — 预览将保留上一次有效的代码",
				other: "%{count} 个问题 — 预览将保留上一次有效的代码",
			},
			hint: "编辑代码:预览和选项会随之更新",
			copied: "已复制",
			copy: "复制代码",
			issue: "第 %{line} 行: %{message}",
		},
	},
	theme: {
		color: {
			label: "主题",
			light: "浅色",
			dark: "深色",
			system: "系统",
		},
		scale: {
			label: "缩放",
			medium: "中",
			large: "大",
		},
		dir: {
			label: "方向",
			ltr: "从左到右",
			rtl: "从右到左",
		},
		express: "Express",
		language: "语言",
	},
	api: {
		props: "Props",
		slots: "插槽",
		events: "事件",
		name: "名称",
		description: "描述",
		type: "类型",
		default: "默认值",
		styles: "样式: ",
		spectrumDocs: "Spectrum CSS 文档",
		iconType: "工作流图标名称",
	},
	docs: {
		coerce: {
			boolean: "需要 yes 或 no",
			number: "需要一个数字",
			enum: "需要以下值之一: %{values}",
			text: "需要文本",
		},
		groups: {
			props: "Props",
			content: "内容",
			appearance: "外观",
			state: "状态",
			link: "链接",
			form: "表单",
			icon: "图标",
			accessibility: "无障碍",
			progress: "进度",
		},
		values: {
			XXS: "超超小",
			XS: "超小",
			S: "小",
			M: "中",
			L: "大",
			XL: "超大",
			XXL: "超超大",
			accent: "强调色",
			primary: "主要",
			secondary: "次要",
			negative: "否定",
			fill: "填充",
			outline: "描边",
			none: "无",
			white: "白色",
			black: "黑色",
		},
	},
	components: {
		button: {
			name: "按钮",
			description:
				"按钮让用户执行操作或进行导航。在一个视图中,为最重要的操作使用一个强调色按钮,其余操作使用主要或次要按钮。",
			props: {
				label: {
					description:
						'按钮的文本。写作标签的内容(`<Button> "Save"`)或写作 `label=`。配合 `hideLabel` 使用时,它会成为无障碍名称。',
				},
				icon: {
					description: "标签前显示的 Spectrum 工作流图标名称(`Edit`、`Delete`、`Add` 等)。",
					placeholder: "例如 Edit",
				},
				iconAfter: {
					description: "将图标显示在标签之后而不是之前。",
				},
				hideLabel: {
					description: "仅图标按钮。请保留 `label`,以便屏幕阅读器能够为其命名。",
				},
				variant: {
					description: "操作的视觉权重和含义。",
				},
				treatment: {
					description: "填充或描边。",
				},
				size: {
					description: "按钮的大小。",
				},
				staticColor: {
					description:
						"在任意主题下,用于图片或彩色背景之上按钮的固定白色或黑色。与主要或次要样式配合使用(强调色仅支持填充)。",
				},
				noWrap: {
					description: "使标签保持单行,并用省略号截断。",
				},
				disabled: {
					description: "不可交互。点击永远不会触发您的处理函数。",
				},
				pending: {
					description: "在内容位置显示进度圆环。按钮仍可获得焦点,但会忽略点击。",
				},
				href: {
					description: "渲染一个带按钮样式的 `<a>`。",
					placeholder: "https://…",
				},
				target: {
					description: '链接目标。`_blank` 还会设置 `rel="noopener noreferrer"`。',
					placeholder: "_blank",
				},
				type: {
					description: "原生按钮类型,用于表单内的按钮。",
				},
				pendingLabel: {
					description: "等待状态下标签之后朗读的词(“Save pending”)。设置它以进行翻译。",
				},
			},
			slots: {
				default: "标签。提供时会替换 label。",
			},
			events: {
				click: "按钮上的原生点击事件。在 `disabled` 或 `pending` 时不会发送。",
			},
			presets: {
				default: "默认",
				savePrimaryAction: "保存(主要操作)",
				cancel: "取消",
				delete: "删除",
				iconOnly: "仅图标",
				saving: "保存中…",
				overAnImage: "图片之上",
				link: "链接",
			},
		},
		icon: {
			name: "图标",
			description:
				"按名称指定的 Spectrum 工作流图标,以当前文本颜色绘制。当图标本身就能表达含义时,请提供标签;当旁边的文字已表达相同含义时,请将标签留空。",
			props: {
				name: {
					description: "工作流图标名称(`Edit`、`Delete`、`Star` 等)。图标字段会建议所有可用的名称。",
					placeholder: "例如 Edit",
				},
				size: {
					description: "Spectrum 图标大小。",
				},
				label: {
					description: "无障碍名称。留空:图标将作为装饰性元素,对屏幕阅读器隐藏。",
					placeholder: "例如 Favorite",
				},
				flipRtl: {
					description: "在从右到左的页面中镜像图标(适用于箭头等方向相关的图标)。",
				},
			},
			presets: {
				default: "默认",
				largeLabelled: "大号,带标签",
				directionAware: "方向感知",
				small: "小号",
			},
		},
		"progress-circle": {
			name: "进度圆环",
			description:
				"显示某项内容正在加载,或操作已进行到什么程度。当持续时间未知时为不确定状态;当有值(0–100)时则显示该值。",
			props: {
				size: {
					description: "圆环的大小。",
				},
				staticWhite: {
					description: "白色,用于在图片或彩色背景之上使用。",
				},
				indeterminate: {
					description: "旋转而不显示具体数值。只要未设置 `value`,也会是这种状态。",
				},
				value: {
					description: "0 到 100 的进度。当持续时间未知时请省略此项(或设置 `indeterminate`)。",
				},
				label: {
					description: "进度条的无障碍名称。",
				},
			},
			presets: {
				default: "默认",
				loadingIndeterminate: "加载中(不确定)",
				almostDone: "即将完成",
				overAnImage: "图片之上",
			},
		},
	},
	preview: {
		hideCode: "隐藏代码",
		code: "代码",
		presets: "%{name} 的预设",
		description:
			"imba-spectrum-next 中的每个组件。切换预设可查看其变体,打开代码可复制,或前往组件页面查看全部选项。顶部的主题切换器在此处同样适用。",
	},
	codeBlock: {
		copied: "已复制",
		copy: "复制",
	},
	mods: {
		help: "Spectrum 会在读取自身 token 之前先读取这些自定义属性。将它们设置在标签上(如下所示)或任意祖先元素上,即可在不覆盖 Spectrum 选择器的情况下重新设置样式。",
		filter: "筛选,例如 radius",
		property: "自定义属性",
		current: "当前值",
		override: "覆盖",
		value: "值",
		overrideName: "覆盖 %{name}",
		none: "没有匹配的自定义属性。",
	},
	iconPicker: {
		none: "没有匹配的图标",
		loading: "正在加载图标…",
	},
	editor: {
		notBuilt: "代码编辑器尚未构建:请运行 `bun run build`",
		failed: "编辑器加载失败: %{error}",
		loading: "正在加载编辑器…",
	},
	getStarted: {
		description:
			"采用 Adobe Spectrum 风格的 Imba 组件。每个组件由三个 Imba 文件组成:标签、复制到 Imba 中的 Spectrum CSS(.styles.imba),以及包含其全部数据的 mobx-state-tree store(.store.imba)。在现有的 Imba + Bun 项目中,这些步骤大约需要 10 分钟。",
		toc: "本页内容",
		terminal: "终端",
		sections: {
			install: "1. 安装",
			compile: "2. 从 node_modules 编译 Imba",
			theme: "3. 应用主题",
			icons: "4. 提供图标服务",
			button: "5. 添加一个按钮",
			store: "6. 用 store 驱动它",
			restyle: "7. 重新设置样式",
		},
		install: {
			registry:
				"该包发布在 GitHub Packages 上,名为 `@illogikal/imba-spectrum-next`。请将 `@illogikal` 作用域指向 GitHub 的注册表,并在 `GITHUB_TOKEN` 中使用具备读取包权限(`read:packages`)的 GitHub token:",
			manager: "包管理器",
			alias: "然后以其普通名称安装,这样每处导入都会是 `imba-spectrum-next/…`:",
		},
		compile: {
			browser:
				"该包提供的是 Imba 源代码而非编译好的 JavaScript,因此您的构建流程也需要编译 `node_modules/imba-spectrum-next` 内部的 .imba 文件。该包自带用于此目的的 Bun 插件(`imba-spectrum-next/bun-plugin`);请在浏览器构建中使用它:",
			preload:
				"Bun 直接运行的代码(服务器、测试)也需要该插件,可通过 `bunfig.toml` 中列出的预加载文件(`preload = ['./preload.ts']`)引入:",
		},
		theme: {
			apply:
				"导入该包即可获得 Spectrum token。`theme.apply!` 会在 <html> 上设置颜色、缩放和方向的类名,并使其与(保存在 localStorage 中的)主题 store 保持同步。",
			manual: "如果不使用 `theme.apply!`,您可以自行在 <html> 上设置这些类名:",
		},
		icons: {
			serve:
				"图标为 Spectrum 工作流图标,按名称从 `/icons/<Name>.svg` 加载。可以从该包中提供服务(文档服务器也是这样做的),或使用 `setIconBaseUrl(url)` 让组件指向其他位置。",
		},
		button: {
			attributes: "属性的使用方式与任何 Imba 标签相同。每个组件页面都配有编辑器:可在那里更改选项并复制代码。",
			next: "[打开 Button 页面](/components/button) · [预览所有组件](/preview)",
		},
		store: {
			intro:
				"一个组件的全部数据都存放在 mobx-state-tree store 中。传入您自己的 store,并可从任意位置修改它:按钮会随之重新渲染。无效的值会被忽略,因此 store 中始终保存着 Spectrum 可以绘制的内容。",
		},
		restyle: {
			mods: "在组件或任意祖先元素上设置 Spectrum 的 --mod-* 自定义属性。每个组件页面都会在 Mods 下列出这些属性及其当前值。如需在整个应用范围内更改,请覆盖这些 token;[CSS 变量](/variables)页面列出了全部变量。",
		},
	},
	variables: {
		description:
			"本页列出了当前主题下每个 Spectrum token 及其值。点击名称即可复制 var(--name)。在全局 CSS 中覆盖它们可重新设置整个应用的样式;组件页面列出了每个组件各自的 --mod-* 属性。",
		search: "搜索名称和值,例如“gray 800”或“button”",
		searchLabel: "搜索变量",
		definedIn: "定义于",
		all: "全部",
		groups: {
			global: "全局",
			light: "浅色",
			dark: "深色",
			medium: "中等缩放",
			large: "较大缩放",
		},
		kindsLabel: "类型",
		kinds: {
			color: "颜色",
			size: "尺寸",
			duration: "时长",
			opacity: "不透明度",
			font: "字体",
			other: "其他",
		},
		onlyReferences: "仅显示引用",
		showChain: "显示 var() 链",
		count: {
			one: "共 %{total} 个变量中的 %{count} 个",
			other: "共 %{total} 个变量中的 %{count} 个",
		},
		clear: "清除筛选",
		section: "%{name} (%{count})",
		copyTitle: "复制 var(…)",
		copied: "已复制 var()",
		more: "显示更多(还剩 %{count} 个)",
		none: "没有变量匹配这些筛选条件。",
	},
	colorStudio: {
		description:
			"选择一种颜色,探索其和谐色,从图片中提取颜色,并收集调色板。点击任意色块可将其添加到调色板;点击调色板中的颜色可对其进行编辑。调色板会保存在此浏览器中。",
		addColor: "将 %{color} 添加到调色板",
		area: "饱和度和亮度",
		areaValue: "饱和度 %{saturation}%,亮度 %{brightness}%",
		picker: "拾色器",
		pick: "选取",
		hue: "色相 %{value}°",
		opacity: "不透明度 %{value}%",
		value: "颜色值",
		invalid: "不是有效颜色",
		format: "格式",
		add: "添加到调色板",
		copied: "已复制",
		copy: "复制",
		harmoniesTitle: "和谐色",
		harmonies: {
			analogous: "类似色",
			monochrome: "单色",
			splitComplement: "分裂互补色",
			triad: "三角色",
			tetrad: "四角色",
			complement: "互补色",
		},
		counts: {
			analogousResults: "颜色数",
			analogousSlices: "间隔",
			monochromeResults: "颜色数",
		},
		tokensAndImage: "Spectrum token 与图片",
		nearest: "最接近的 Spectrum 颜色",
		nearestHelp: "在此主题下与当前颜色最接近的 Spectrum 色阶 token。点击其中一个即可复制 var(…)。",
		copiedVar: "已复制 var()",
		fromImage: "来自图片的颜色",
		imageAlt: "用于提取颜色的图片",
		drop: "将图片拖放到此处,或点击选择一张图片",
		removeImage: "移除图片",
		paletteTitle: "调色板",
		palette: "调色板 (%{count})",
		copyList: "复制列表",
		copyCss: "复制为 CSS 变量",
		clear: "清空",
		editTitle: "编辑此颜色",
		edit: "编辑 %{color}",
		remove: "移除 %{color}",
		empty: "暂无内容。点击色块或“添加到调色板”。",
	},
	parse: {
		unclosedString: "字符串未闭合",
		literalOnly: "此处只能编辑字面量值",
		unknown: '未知值 "%{name}" 已被忽略',
		twice: '"%{name}" 被设置了两次;以最后一次为准',
		unclosedCall: "create%{tag}Store 之后的 ( 未闭合",
		unclosedValues: "store 的值中 { 未闭合",
		unexpectedInValues: 'store 的值中出现意外的 "%{char}"',
		expectedPair: '%{name}: 需要 "name: value" 的形式',
		noTag: "未找到 <%{tag}> 标签",
		unclosedStyle: "样式块 [ 未闭合",
		unexpected: '意外的 "%{char}"',
		unclosedTag: "<%{tag}> 缺少闭合的 >",
		noContent: "<%{tag}> 不接受文本内容",
		unclosedContent: "> 之后的字符串未闭合",
		contentString: "> 之后的内容必须是带引号的字符串",
	},
};

export default zh;
