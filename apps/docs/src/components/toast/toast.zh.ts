// <toast> in zh. Keys follow toast.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "轻提示",
	description:
		"某事发生后在页面上方出现、随后自行消失的简短消息，例如“已保存”或“上传失败”。在页面中放一个 ToastRegion 并调用 toast()；指针悬停或获得焦点时计时暂停。操作可以是一个函数：标签上的 onAction，或在 toast() 中传入。它像 Popover 一样淡入滑入、淡出滑出。",
	props: {
		variant: {
			description: "中性、信息、成功或错误。",
		},
		message: {
			description: "消息内容。子元素会替换它。",
		},
		actionLabel: {
			description: "一个应对操作，显示为描边按钮。带操作的轻提示不会超时。",
		},
		dismissable: {
			description: "其关闭按钮。",
		},
		timeout: {
			description: "停留时长，单位为毫秒，不少于 5000。0 表示一直显示到被关闭。演练场从 0 开始，以便保持显示。",
		},
		closeLabel: {
			description: "屏幕阅读器读到的关闭按钮名称。",
		},
		open: {
			description: "是否显示。时间到或被关闭时关闭。",
		},
		id: {
			description: "它是队列中的哪一条。相同的 id 出现两次会替换第一条。",
		},
	},
	presets: {
		default: "默认",
		info: "信息",
		positive: "成功",
		negative: "错误",
		long: "长消息",
		notDismissable: "不可关闭",
	},
	events: {
		action: "其按钮被按下；随后轻提示关闭。",
		close: "已关闭；detail 中的 reason 为 timeout、button 或 action。",
	},
	slots: {
		default: "消息内容，代替 message。",
	},
	demo: {
		show: "以轻提示显示",
		region: "通知",
		calls: "函数被调用时传入的参数",
		none: "点按撤销、关闭一条轻提示，或等它超时。",
	},
};
