// <coach-indicator> in ja. Keys follow coach-indicator.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "コーチインジケーター",
	description: "コーチマークが指している対象を示す、脈打つ輪。",
	props: {
		ownColor: {
			description: "バリアントの色に代えて、リングにページ独自の色。",
		},
		variant: {
			description: "テーマに合わせた色か、テーマに従わない面のための固定の明暗か。",
		},
		quiet: {
			description: "脈打つ三重の輪ではなく、静かな一重の輪。",
		},
		label: {
			description: "輪が指しているもの。空ならば装飾として扱われます。",
		},
	},
	presets: {
		ownColor: "独自の色",
		default: "既定",
		quiet: "控えめ",
		danger: "危険",
		light: "明るい",
	},
};
