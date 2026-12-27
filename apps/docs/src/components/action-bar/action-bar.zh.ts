// <action-bar> in zh. Keys follow action-bar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "操作栏",
	description: "选中内容后滑入的横栏：说明选中了多少，并给出可以对它们做的事。这些操作是它的子元素，通常是一个操作组。",
	props: {
		open: {
			description: "让横栏滑入。关闭时它没有高度，里面的东西也无法触及。",
		},
		selection: {
			description: "选中了什么，用文字表示：“已选择 2 项”。计数由应用负责，显示由横栏负责。",
		},
		label: {
			description: "横栏的无障碍名称。没有它就退回使用选择文字，而那会随数量变化。",
		},
		closeLabel: {
			description: "关闭按钮的无障碍名称。",
		},
		emphasized: {
			description: "更深色的横栏，适合浮在内容之上时。",
		},
		sticky: {
			description: "页面滚动时贴在容器底部。",
		},
		fixed: {
			description: "相对视口固定，而非相对容器。",
		},
		flexible: {
			description: "填满可用宽度，而不保持横栏自身的最大宽度。",
		},
	},
	presets: {
		default: "默认",
		emphasized: "强调",
		flexible: "弹性宽度",
		closed: "已关闭",
	},
	demo: {
		edit: "编辑",
		copy: "复制",
		delete: "删除",
	},
	slots: {
		default: "可以对选中内容做的事，通常是 `<ActionGroup>`。",
	},
	events: {
		close: "关闭按钮被按下。请清除选择——横栏不会代劳。",
	},
};
