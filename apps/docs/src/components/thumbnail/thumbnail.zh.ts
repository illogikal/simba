// <thumbnail> in zh. Keys follow thumbnail.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "缩略图",
	description: "图像、图层或颜色的小方形预览。带透明部分的图像会透出棋盘格,以便区分透明与白色。",
	props: {
		src: {
			description: "图像的地址。",
		},
		alt: {
			description: "图像的内容,供看不到它的读者使用。留空则视为装饰——旁边的标签已说明同样内容时这样做是对的。",
		},
		size: {
			description: "Spectrum 的缩略图尺寸,50 到 1000。任何数字都会按最接近的尺寸绘制。",
		},
		cover: {
			description: "图像填满方块并被裁切,而不是缩放放入其中。",
		},
		layer: {
			description: "按图层面板中的图层绘制,带边框和选中状态。",
		},
		background: {
			description: "图像背后的颜色,替代棋盘格。",
		},
		selected: {
			description: "标记为选中的那个(用于图层)。",
		},
		disabled: {
			description: "变暗:可见但不可用。",
		},
	},
	presets: {
		selected: "已选中",
		default: "默认",
		transparent: "带透明",
		cover: "裁切填满",
		background: "在颜色上",
		layer: "选中的图层",
		large: "大",
		disabled: "禁用",
	},
};
