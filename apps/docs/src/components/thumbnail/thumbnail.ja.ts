// <thumbnail> in ja. Keys follow thumbnail.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "サムネイル",
	description:
		"画像・レイヤー・色の小さな正方形のプレビュー。透明部分のある画像には市松模様が透けて見え、透明と白を見分けられます。",
	props: {
		src: {
			description: "画像のアドレス。",
		},
		alt: {
			description:
				"画像に写っているもの(見えない読み手のため)。空なら装飾として扱います。横のラベルが同じことを言っている場合はそれで構いません。",
		},
		size: {
			description: "Spectrum のサムネイルサイズ(50〜1000)。どの数値も最も近いサイズで描かれます。",
		},
		cover: {
			description: "画像を正方形いっぱいに広げて切り抜きます(収めるのではなく)。",
		},
		layer: {
			description: "レイヤーパネルのレイヤーとして、枠と選択状態付きで描きます。",
		},
		background: {
			description: "市松模様の代わりに画像の後ろに置く色。",
		},
		selected: {
			description: "選ばれたものとして示します(レイヤー用)。",
		},
		disabled: {
			description: "淡色表示:見えますが使えません。",
		},
	},
	presets: {
		selected: "選択中",
		default: "既定",
		transparent: "透明部分あり",
		cover: "切り抜いて全面に",
		background: "色の上",
		layer: "選択されたレイヤー",
		large: "大",
		disabled: "無効",
	},
};
