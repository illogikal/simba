// <avatar> in ja. Keys follow avatar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アバター",
	description:
		"アバターはその人を示します。写真、または写真がなければイニシャル。在席を示すドットも付けられ、その状態は読み上げにも含まれます。",
	props: {
		name: {
			description: "その人。写真がないときのイニシャルと、アバターのアクセシブルな名前に使われます。",
		},
		src: {
			description:
				"写真。ないときは `name` のイニシャルを、名前から決まる色で描きます。同じ人はどこでも同じ色になります。",
			placeholder: "例: /people/ada.jpg",
		},
		size: {
			description: "アバターの大きさ。",
		},
		status: {
			description: "在席ドット。色のドットだけでは見えない人に伝わらないため、アクセシブルな名前にも含めます。",
		},
		href: {
			description: "アバターをこのアドレスへのリンクにします。",
			placeholder: "例: /people/ada",
		},
		disabled: {
			description: "アバターを淡くし、リンクを外します。",
		},
	},
	presets: {
		initials: "イニシャル",
		picture: "写真",
		online: "オンライン",
		busy: "取り込み中",
		link: "リンクとして",
		pictureLink: "写真のリンク",
		small: "小",
		disabled: "無効",
	},
};
