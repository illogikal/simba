import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# One step of a steplist. `done` is behind the reader, `at` is where they are; everything after
# that is ahead of them, which the list works out for itself.
const SteplistItem = types.model('SteplistItem', {
	label: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
})

# Everything a Steplist shows: the steps, which one the reader is on, and how much of each is
# drawn. The steps are one string so a page can write them in markup — a line or a comma each,
# ending in `!` for a step that cannot be jumped to.
export const SteplistStore = types.model('SteplistStore', {
	steps: types.optional(types.string, '')
	# which step the reader is on, counting from 0. Everything before it is done.
	at: types.optional(types.number, 0)
	# The words under each marker. Off, the labels are still there for a screen reader and for
	# the tooltip — a row of dots with nothing to read is a row of dots.
	showLabels: types.optional(types.boolean, yes)
	# the steps can be jumped to, which makes each marker a button
	interactive: types.optional(types.boolean, no)
	# smaller markers and tighter spacing, for a list that is part of something else
	small: types.optional(types.boolean, no)
	# the step's words on hover, for a list drawn without labels
	tooltip: types.optional(types.boolean, no)
	# what the whole list is for, read out as its name
	label: types.optional(types.string, '')
}).views(do(store)
	{
		# the steps as written: `Choose a plan,Pay,Done` — `!` marks one that cannot be jumped to
		get items
			const lines = store.steps.split(/[\n,]/).map(do(line) line.trim!).filter(do(line) line.length)
			lines.map(do(line, at)
				const disabled = line.endsWith('!')
				{ label: disabled ? line.slice(0, -1).trim! : line, disabled: disabled, at: at }
			)
		# type: { label: string, disabled: boolean, at: number }[]

		get count
			store.items.length

		# the step the reader is on, pulled inside the list rather than pointing past its end
		get boundedAt
			Math.min(Math.max(Math.round(store.at), 0), Math.max(store.count - 1, 0))

		get currentLabel
			const item = store.items[store.boundedAt]
			item ? item.label : ''

		# what a step is: done, where the reader is, or still ahead of them
		get stateOf
			do(at)
				return 'current' if at == store.boundedAt
				at < store.boundedAt ? 'complete' : 'ahead'
		# type: (at: number) => string
	}
).actions(do(store)
	{
		...storeActions(store)
		# Goes to a step. A step that cannot be jumped to, or one that is not in the list, is
		# left alone rather than moving the reader somewhere that does not exist.
		goTo: do(at)
			const item = store.items[at]
			return store.at unless item and !item.disabled
			store.set('at', at)
		# type: (at: number) => unknown
		next: do store.goTo(store.boundedAt + 1) # type: () => unknown
		previous: do store.goTo(store.boundedAt - 1) # type: () => unknown
	}
)

# A SteplistStore from loose values (invalid ones are dropped instead of throwing).
export const createSteplistStore = storeFactory(SteplistStore)
