// <quick-actions> in zh. Keys follow quick-actions.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "快捷操作",
	description: "浮现在某个对象（卡片、图片、行）之上的小型按钮条，放置你会对它做的那两三件事。",
	props: {
		open: {
			description: "按钮条是否显示。页面通常交给 onHover 处理。",
		},
		onHover: {
			description: "当指针位于所属对象上方，或其中任何元素获得键盘焦点时显示按钮条。",
		},
		placement: {
			description: "位于该对象的哪个角。",
		},
		label: {
			description: "这组按钮的用途，会作为组的名称读出。",
		},
		overlay: {
			description: "按钮后方的遮罩，适用于位于图片上、否则按钮缺少依托的情况。",
		},
		disabled: {
			description: "完全不显示按钮条。不是变暗，而是根本不绘制。",
		},
	},
	presets: {
		default: "默认",
		bottomStart: "左下角",
		overlay: "位于图片上",
		always: "始终显示",
	},
	slots: {
		default: "按钮（ActionButton），通常仅含图标且为安静样式。",
	},
	demo: {
		edit: "编辑",
		delete: "删除",
		hover: "悬停或用 Tab 进入",
	},
};
