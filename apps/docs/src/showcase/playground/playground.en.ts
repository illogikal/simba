// The words the playground Showcase template shows. Beside the template rather than in
// locales/en.ts; assembled into `showcase.playground` by tools/docs-registry.ts.
export default {
	title: "Playground",
	preset: "Preset",
	presetPlaceholder: "Load a preset…",
	save: "Save",
	viewCode: "View code",
	share: "Share",
	more: "More",
	menu: {
		filters: "Content filter preferences",
		delete: "Delete preset",
	},
	instruction: "Instruction",
	instructionPlaceholder: {
		insert: "What should go in the middle?",
		edit: "Fix the grammar.",
	},
	text: "Your text",
	textPlaceholder: "Write a tagline for an ice cream shop.",
	submit: "Submit",
	done: "Done",
	undo: "Undo the last run",
	mode: "Mode",
	modes: {
		complete: "Complete",
		insert: "Insert",
		edit: "Edit",
	},
	model: "Model",
	models: {
		large: "Large",
		medium: "Medium",
		small: "Small",
		code: "Code",
	},
	settings: {
		temperature: {
			label: "Temperature",
			help: "Lower values make the output more focused and repeatable; higher ones make it more varied.",
		},
		maxLength: {
			label: "Maximum length",
			help: "The most tokens a run may add. A token is about three quarters of a word.",
		},
		topP: {
			label: "Top P",
			help: "Only the likeliest words whose chances add up to this share are considered for the next one.",
		},
	},
	presetNames: {
		grammar: "Grammatical standard English",
		tweet: "Tweet classifier",
		summary: "Summarize for a second grader",
		translate: "Translate to French",
	},
	presets: {
		grammar: {
			text: "She no went to the market.",
			instruction: "Correct this to standard English.",
		},
		tweet: {
			text: "Decide whether a tweet's sentiment is positive, neutral or negative.\n\nTweet: I loved the new Batman movie!\nSentiment:",
			instruction: "Classify the sentiment.",
		},
		summary: {
			text: "Jupiter is the fifth planet from the Sun and the largest in the Solar System.",
			instruction: "Summarize this for a second grader.",
		},
		translate: {
			text: "What rooms do you have available?",
			instruction: "Translate this into French.",
		},
	},
	reply: {
		default:
			"Scoops of happiness, served daily. Every cone is made by hand, with fruit from the farm down the road and nothing you can't pronounce.",
		grammar: "She did not go to the market.",
		tweet: "Positive",
		summary:
			"Jupiter is the biggest planet near us. It is so big that more than a thousand Earths could fit inside it!",
		translate: "Quelles chambres avez-vous de disponibles ?",
	},
};
