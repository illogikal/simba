// <color-handle> in zh. Keys follow color-handle.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "颜色手柄",
	description: "在区域、滑块或色轮上标出所选颜色的那个圆环。各颜色组件都会自己放一个，很少需要单独写。",
	props: {
		color: {
			description: "环里的颜色：手柄此刻落在什么颜色上。",
		},
		focused: {
			description: "它所属的控件拿到了键盘焦点。",
		},
		disabled: {
			description: "它所属的控件不能用。",
		},
	},
	presets: {
		default: "默认",
		focused: "聚焦",
		translucent: "半透明",
		disabled: "禁用",
	},
};
