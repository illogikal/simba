import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

export const MODES = ['complete', 'insert', 'edit']
export const MODELS = ['large', 'medium', 'small', 'code']
export const PRESETS = ['grammar', 'tweet', 'summary', 'translate']

# A writing playground: the text, the instruction for the edit mode, the settings beside them,
# and every run so far, so one can be undone.
export const PlaygroundStore = types.model('PlaygroundStore', {
	mode: types.optional(types.enumeration('PlaygroundMode', MODES), 'complete')
	preset: types.optional(types.string, '')
	model: types.optional(types.string, 'large')
	temperature: types.optional(types.number, 0.56)
	maxLength: types.optional(types.number, 256)
	topP: types.optional(types.number, 0.9)
	text: types.optional(types.string, '')
	instruction: types.optional(types.string, '')
	history: types.array(types.string)
}).views(do(store)
	{
		get canUndo
			store.history.length > 0

		# how many words a run may add, from the maximum length (tokens are about ¾ of a word)
		get wordBudget
			Math.max(4, Math.round(store.maxLength * 0.75 / 4))
	}
).actions(do(store)
	{
		...storeActions(store)

		# A preset is a starting text and instruction, which the page reads in its language.
		usePreset: do(id, text, instruction)
			store.preset = id
			store.history.push(store.text)
			store.text = text
			store.instruction = instruction

		begin: do
			store.history.push(store.text)

		append: do(words)
			store.text = store.text + words

		undo: do
			return unless store.canUndo
			store.text = store.history.pop!
	}
)
