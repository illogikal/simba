// <color-field> in zh. Keys follow color-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "颜色字段",
	description:
		"一个装颜色的文本字段，末尾的色块可以打开选择器。浏览器能读的写法都收（十六进制、颜色名、rgb），输出时统一成一种写法。",
	props: {
		clearable: {
			description: "画出清空该字段的叉号。",
		},
		value: {
			description: "颜色。读得出是颜色并且离开字段后，按所选格式写回。",
		},
		label: {
			description: "字段上方的文字。",
		},
		placeholder: {
			description: "还没输入时字段里的提示文字。",
		},
		size: {
			description: "字段的大小。",
		},
		quiet: {
			description: "用下划线而不是方框来画。",
		},
		sideLabel: {
			description: "把标签放在字段旁边，而不是上面。",
		},
		fullWidth: {
			description: "让字段占满可用宽度。",
		},
		disabled: {
			description: "字段不接收内容，键盘也会跳过。",
		},
		readOnly: {
			description: "颜色可读可复制，但不能更改。",
		},
		required: {
			description: "提交表单前必须填写。",
		},
		validation: {
			description: "页面对这个颜色的判断。不是颜色的内容无论如何都算错。",
		},
		helpText: {
			description: "字段下方的一行说明。",
		},
		errorText: {
			description: "颜色有误时取代说明显示的那一行。",
		},
		name: {
			description: "随表单提交时这个字段的名称。",
		},
		colorSpace: {
			description: "选择器使用、数值写入所用的色彩空间。",
		},
		format: {
			description: "颜色的写法：hex、rgb、hsl 或 oklch。",
		},
		alpha: {
			description: "允许颜色半透明，并给选择器一个透明度滑块。",
		},
		spacePicker: {
			description: "允许在选择器中更改色彩空间。",
		},
		mode: {
			description: "字段的用途：整个颜色、仅色相，或仅不透明度。",
		},
		variables: {
			description: "允许用 CSS 变量充当颜色：原样保留所写内容，并显示其解析出的颜色。",
		},
		placeholderColor: {
			description: "字段为空时在色块中显示的颜色。不会写回。",
		},
		resolved: {
			description: "字段中的变量在本页解析出的颜色。由程序算出，而非设置。",
		},
		chain: {
			description: "字段中的变量依次经过的变量。由程序算出，而非设置。",
		},
		palette: {
			description: "在色域之前列出的颜色，每行一个或用逗号分隔。",
		},
		open: {
			description: "选择器是否已打开。",
		},
		variant: {
			description: "选择器选择色相的方式：方块下方的滑块（area），或围绕方块的色环（wheel）。",
		},
		eyedropper: {
			description: "选择器中的一个按钮，可从屏幕任意位置取色。仅在浏览器支持时显示（Chrome 和 Edge）。",
		},
		recent: {
			description: "记住在此选择的颜色并再次提供，最新的在前。仅保存在内存中。",
		},
		recentColors: {
			description: "记住的颜色，最新的在前。页面可以填写它以保留这些颜色。",
		},
	},
	events: {
		change: "颜色已确定：输入完成或已选取。",
		input: "滑块仍在移动、或仍在输入时的颜色。",
		open: "选择器已打开或已关闭。",
	},
	presets: {
		hue: "仅色相",
		opacity: "仅不透明度",
		default: "默认",
		named: "用颜色名",
		palette: "带常用颜色",
		alpha: "半透明",
		oklch: "用 OKLCH",
		invalid: "不是颜色",
		sideLabel: "标签在旁边",
		disabled: "停用",
		wheel: "用色环选色相",
		recent: "最近使用的颜色",
	},
};
