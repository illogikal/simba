// <font-field> in zh. Keys follow font-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "字体字段",
	description:
		"设置一套字体，可整体设置，也可逐项设置。字体、字重、字号、字形和行高只有放在一起才有意义，所以默认画出全部五项，下面附一行样例；给出 `facet` 就只留一项，供只有一项可填的行使用。",
	props: {
		clearable: {
			description: "在每一项的列表顶部提供一行，用于清空该项。",
		},
		family: {
			description: "字体，按输入或选择的原样保留 —— 一个字体栈，或 `var(--spectrum-serif-font-family-stack)`。",
		},
		weight: {
			description: "字重，按写法保留。有主题的页面里多半是名称而不是数字。",
		},
		fontSize: {
			description: "字号。因为 `size` 是字段本身的大小，这里叫 `fontSize`。",
		},
		fontStyle: {
			description: "字形。因为 `style` 是元素的行内样式，这里叫 `fontStyle`。",
		},
		lineHeight: {
			description: "行高，一个数字或一个长度。",
		},
		facet: {
			description: "这个字段是哪一项。留空则画出全部五项。",
		},
		label: {
			description: "字段上方、或五行上方的文字。",
		},
		sample: {
			description: "用字段当前所持的字体画出的文字。",
		},
		showSample: {
			description: "在各行下面画出样例。",
		},
		variables: {
			description: "同时提供页面自己声明的变量，只留下能用于当前这一项的。Spectrum 的整套文字样式就是这样取到的。",
		},
		letterSpacing: {
			description: "字与字之间的间距，按输入原样保留。一个长度或 `normal`。",
		},
		wordSpacing: {
			description: "词与词之间的间距，按输入原样保留。",
		},
		textTransform: {
			description: "大小写处理：`uppercase`、`lowercase`、`capitalize`，或不处理。",
		},
		textDecoration: {
			description: "穿过文字、在其下或其上的线。",
		},
		textAlign: {
			description: "各行在所给空间中如何摆放。",
		},
		verticalAlign: {
			description: "文字相对于行基线的位置。它移动基线，而“上标”不会。",
		},
		variantPosition: {
			description: "向字体索取它自带的上标或下标字形。没有这些字形的字体保持原样，所以看起来可能毫无变化。",
		},
		variantCaps: {
			description: "小型大写，以及字体自带的其他字形变体。",
		},
		variantNumeric: {
			description: "字体使用哪种数字 —— 需要对齐的数字列用 `tabular-nums`，正文用 `oldstyle-nums`。",
		},
		fontFeatures: {
			description: "按标签指定 OpenType 特性，写法与 CSS 相同：`'tnum' 1`。",
		},
		extras: {
			description: "画出该组最后一个按钮，用来打开其余的排版设置。",
		},
		keywords: {
			description:
				"在各项的令牌旁边一并提供 CSS 自带的关键字 —— `bold`、`oblique`、`sans-serif`。Spectrum 的比例尺并未覆盖这些属性。",
		},
		size: {
			description: "字段及其控件的大小。",
		},
		quiet: {
			description: "在使用之前不显示边框。",
		},
		sideLabel: {
			description: "标签放在字段旁边而不是上方。",
		},
		fullWidth: {
			description: "字段填满容纳它的空间。",
		},
		validation: {
			description: "有效、无效，或两者都不是。",
		},
		helpText: {
			description: "字段下方的一行文字。",
		},
		errorText: {
			description: "字段无效时取代帮助文字。",
		},
		required: {
			description: "没有它表单不会提交。",
		},
		readOnly: {
			description: "可以看到和读出，但不能更改。",
		},
		disabled: {
			description: "字段不能使用。",
		},
		name: {
			description: "表单提交各项时使用的名称，每行再加上自己的。",
		},
		resolved: {
			description: "每一项在这里最终是什么，形如 `facet=值` 的若干组。由组件写入。",
		},
		query: {
			description: "在打开的列表输入框中键入的内容，用于筛选下方的行。由组件写入。",
		},
		openFacet: {
			description: "哪一项的列表是打开的。",
		},
	},
	presets: {
		default: "默认",
		aSerifBody: "衬线正文",
		oneFacet: "只有一项",
		plainValues: "直接写值",
		pageVariables: "页面自己的变量",
		disabled: "已禁用",
	},
	events: {
		change: "某一项变了。",
		input: "正在输入某一项。",
		open: "列表打开或收起了。",
	},
};
