// <quick-actions> in ja. Keys follow quick-actions.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "クイックアクション",
	description: "カードや画像、行などの上に現れる小さなボタンバー。そこで行う 2〜3 の操作を並べます。",
	props: {
		open: {
			description: "バーが表示されているか。通常は onHover に任せます。",
		},
		onHover: {
			description: "対象の上にポインターがある間、またはその中の何かがキーボード焦点を持つ間、バーを表示します。",
		},
		placement: {
			description: "対象のどの隅に置くか。",
		},
		label: {
			description: "このボタン群が何のためのものか。グループの名前として読み上げられます。",
		},
		overlay: {
			description: "ボタンの後ろに敷くスクリム。画像の上など、そのままでは土台のない場合に使います。",
		},
		disabled: {
			description: "バーを出しません。薄く表示するのではなく、そもそも描画しません。",
		},
	},
	presets: {
		default: "デフォルト",
		bottomStart: "左下",
		overlay: "画像の上",
		always: "常に表示",
	},
	slots: {
		default: "ボタン（ActionButton）。通常はアイコンのみ、静かな表示で。",
	},
	demo: {
		edit: "編集",
		delete: "削除",
		hover: "ポインターを載せるか Tab で入る",
	},
};
