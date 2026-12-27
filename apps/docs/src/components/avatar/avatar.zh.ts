// <avatar> in zh. Keys follow avatar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "头像",
	description: "头像表明某个人：他的照片，或没有照片时的姓名首字母。状态点可以表示是否在线，并且该状态也会被读出。",
	props: {
		name: {
			description: "这个人。没有照片时用作首字母，同时作为头像的无障碍名称。",
		},
		src: {
			description: "照片。没有时会用 `name` 的首字母，颜色由名字决定，因此同一个人在各处颜色一致。",
			placeholder: "例如 /people/ada.jpg",
		},
		size: {
			description: "头像尺寸。",
		},
		status: {
			description: "在线状态点。它也会加入无障碍名称，因为仅凭彩色圆点对看不见的人毫无意义。",
		},
		href: {
			description: "让头像成为指向该地址的链接。",
			placeholder: "例如 /people/ada",
		},
		disabled: {
			description: "让头像变暗并移除链接。",
		},
	},
	presets: {
		initials: "首字母",
		picture: "照片",
		online: "在线",
		busy: "忙碌",
		link: "作为链接",
		pictureLink: "图片链接",
		small: "小号",
		disabled: "已禁用",
	},
};
