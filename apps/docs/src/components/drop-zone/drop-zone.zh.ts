// <drop-zone> in zh. Keys follow drop-zone.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "拖放区",
	description: "把文件拖进来的虚线框，后面还藏着一个链接，给更想自己挑一个的人。",
	props: {
		illustration: {
			description: "文字上方放哪幅画。选 none 可在插图插槽里放自己的画。",
		},
		heading: {
			description: "中间那行，说明能放什么进来。",
		},
		description: {
			description: "下面那行，挑选文件的链接就在这里。",
		},
		accept: {
			description: "挑选时提供哪些文件，按文件输入框接受的写法。",
		},
		multiple: {
			description: "可以放入或挑选多个文件。",
		},
		disabled: {
			description: "这个区什么都不收，键盘也会跳过。",
		},
		dragged: {
			description: "有东西正悬在区上。拖动进出时由标签设置。",
		},
		files: {
			description: "区域中的文件。页面可以设置它，让区域一开始就带着文件。",
		},
		maxFiles: {
			description: "接收多个文件时，同时最多保留多少个。0 表示不限。",
		},
		demo: {
			description: "此演示往区域里放哪些文件。区域本身保存被放进来的文件。",
		},
		preview: {
			description: "代替文字显示的图片：刚放进来的照片，或页面本来就有的一张。",
		},
		previewLabel: {
			description: "告诉看不到图片的人这是什么。留空则图片只是装饰，由文件名代为说明。",
		},
		clearable: {
			description: "显示一个按钮，用来把放进来的文件再取出去。",
		},
		clearLabel: {
			description: "这个按钮叫什么，给看不到它的人。",
		},
		moreLabel: {
			description: "在可接收多个文件的区域中，用于添加更多文件的链接名称。",
		},
		refusedCount: {
			description: "上一次放入的文件里，因不属于允许的类型而被拒的数量。",
		},
		refusedText: {
			description: "放进来的东西不属于允许的类型时，这里显示的话。",
		},
		refusedFull: {
			description: "被挡下的文件只是因为区域已满。",
		},
		fullText: {
			description: "区域已满时显示的话，而不是说文件类型不对。",
		},
	},
	presets: {
		default: "默认",
		dragged: "有文件悬在上面时",
		images: "只收图片",
		disabled: "停用",
		picture: "放进来一张照片",
		filled: "已收到文件",
		gallery: "几张图片",
		mixed: "图片和文档",
		refused: "放了不收的东西",
	},
	slots: {
		default: "挑选文件那个链接上的字。",
		illustration: "字上方的插图。",
	},
	events: {
		change: "有文件进来了，拖放或挑选均可。详情里带着文件本身、数量，以及头一个的名字。",
		refuse: "放进来的文件不在允许的类型里。详情里带着这些文件和数量。",
		clear: "放进来的文件被取走了。",
	},
};
