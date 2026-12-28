// <search> in zh. Keys follow search.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "搜索",
	description: "带放大镜和清空叉号的输入框。它可以在输入时给出候选，并把已搜索过的词保留为标签。",
	props: {
		ariaLabel: {
			description: "没有可见标签时字段的名称，会作为名称朗读，例如在工具栏中。",
		},
		clearable: {
			description: "画出清空搜索内容的叉号。",
		},
		value: {
			description: "输入框中的内容。",
		},
		placeholder: {
			description: "输入框为空时显示的灰色文字。",
		},
		defaultValue: {
			description: "未输入内容时搜索所采用的默认值；没有占位文字时显示在占位文字的位置。",
		},
		label: {
			description: "该输入框的用途，写在其上方。",
		},
		size: {
			description: "输入框及其放大镜和叉号的尺寸。",
		},
		quiet: {
			description: "在悬停或获得键盘焦点之前不显示边框。",
		},
		disabled: {
			description: "输入框既不能读取也不能输入。",
		},
		readOnly: {
			description: "输入框可读取但不能输入。",
		},
		loading: {
			description: "搜索正在进行：叉号变为加载指示，直到结果返回。",
		},
		fullWidth: {
			description: "输入框占满可用宽度。",
		},
		fullHeight: {
			description: "更高的输入框与更大的放大镜，适用于以搜索为核心的页面。",
		},
		name: {
			description: "表单提交该文本时使用的名称。",
		},
		inputType: {
			description: "输入框接受的类型：日期类型会弹出日期选择，数字类型会弹出数字键盘。",
		},
		validation: {
			description: "字段中的内容是有效、无效，还是尚未判定。",
		},
		helpText: {
			description: "输入框下方的文字：说明应填写什么。",
		},
		errorText: {
			description: "无效时显示在下方的文字，取代帮助文本。",
		},
		tags: {
			description: "已搜索过的词，以标签形式显示在输入框内：每行一个或以逗号分隔。",
		},
		tagsRemovable: {
			description: "每个标签都带有一个用于移除它的叉号。",
		},
		tagsReorderable: {
			description: "标签可以拖动重排，适用于顺序即查询的搜索。",
		},
		collects: {
			description: "从列表中选择的行会变成标签，而不是填入输入框。",
		},
		suggestions: {
			description: "可供搜索的内容：每行一个或以逗号分隔。输入会进行筛选，并在词中任意位置匹配，而不仅是开头。",
		},
		external: {
			description: "由页面自行筛选候选：它们到达时已筛选完毕，列表按原样显示。",
		},
		suggestionsLoading: {
			description: "候选正在获取中：列表显示正在等待，而不是没有结果。",
		},
		open: {
			description: "输入框下方的列表已展开。",
		},
		highlighted: {
			description: "键盘当前位于列表的哪一行。",
		},
		limit: {
			description: "一次最多提供多少行。",
		},
	},
	presets: {
		default: "默认",
		suggestions: "带候选",
		collecting: "收集标签",
		loading: "搜索中",
		waiting: "等待候选",
		quiet: "安静",
		fullHeight: "整高",
		invalid: "无效",
		disabled: "禁用",
	},
	events: {
		input: "在输入框中输入了内容，并带有当前内容。",
		search: "在没有可选行时按下回车，于是文本本身就是搜索词。",
		select: "从列表中选取了一行。",
		clear: "叉号清空了输入框。",
		tags: "新增、移除或移动了标签，并带有当前的整排标签。",
		open: "列表打开或关闭。",
	},
	slots: {
		contextualHelp: "显示在标签之后（标签之外）的 ContextualHelp（ⓘ），这样它的按钮不会被当作字段名称的一部分读出。",
	},
};
