import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { ACTION_BUTTON_SIZES, ACTION_BUTTON_TREATMENTS } from '../action-button/action-button.store'

export const CYCLE_BUTTON_SIZES = ACTION_BUTTON_SIZES
export const CYCLE_BUTTON_TREATMENTS = ACTION_BUTTON_TREATMENTS
# A cycle button's colour is not one colour: it is the state it is in. `colored` says that the
# states themselves mean something — the first one is the good one, the last one is the bad
# one, and a half-on button is neither yet — and the button is drawn in the colour that says
# so. `neutral` is the grey button, for a cycle that is only a choice (grid, list, cards).
export const CYCLE_BUTTON_VARIANTS = ['neutral', 'colored']

const list = do(text) text.split(',').map(do(part) part.trim()).filter(Boolean)

# Everything a CycleButton shows. A state is a name, an icon and a label, given as three
# lists in the same order: 'play,pause' / 'Play,Pause' / 'Play,Pause'. Attributes are strings
# so a page can set them in markup without building an array.
export const CycleButtonStore = types.model('CycleButtonStore', {
	states: types.optional(types.string, 'on,off')
	icons: types.optional(types.string, 'Checkmark,Close')
	labels: types.optional(types.string, '')
	index: types.optional(types.number, 0)
	# Neither state: the dash a button wears when what it switches is half on — some of the
	# rows picked, a setting that differs across a selection. It outranks the index in what is
	# drawn, and the next press settles it to the state the index names.
	indeterminate: types.optional(types.boolean, no)
	# `colored` or `neutral`: whether the states carry a meaning worth a colour (see above)
	variant: types.optional(types.enumeration('CycleButtonVariant', CYCLE_BUTTON_VARIANTS), 'neutral')
	size: types.optional(types.enumeration('CycleButtonSize', CYCLE_BUTTON_SIZES), 'M')
	treatment: types.optional(types.enumeration('CycleButtonTreatment', CYCLE_BUTTON_TREATMENTS), 'quiet')
	emphasized: types.optional(types.boolean, no)
	hideLabel: types.optional(types.boolean, yes)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# One entry per state, each with whatever icon and label line up with it. A missing
		# icon or label falls back to the state's own name, so two lists are enough to start.
		get items # type: { state: string, icon: string, label: string }[]
			const names = list(store.states)
			const icons = list(store.icons)
			const labels = list(store.labels)
			const length = Math.max(names.length, icons.length, 1)
			const items = []
			let at = 0
			while at < length
				const name = names[at] ?? icons[at] ?? String(at)
				items.push({ state: name, icon: icons[at] ?? '', label: labels[at] ?? name })
				at++
			items

		# the index, kept inside the list however it was set
		get at
			const length = store.items.length
			length ? ((Math.round(store.index) % length) + length) % length : 0

		get current # type: { state: string, icon: string, label: string } | null
			store.items[store.at]

		get currentState
			store.current ? store.current.state : ''

		get currentIcon
			store.current ? store.current.icon : ''

		get currentLabel
			store.current ? store.current.label : ''

		get nextAt
			store.items.length ? (store.at + 1) % store.items.length : 0

		# Which of the ActionButton's own colours the button is drawn in. A `colored` cycle
		# reads its states as an opinion: the first is what went right, the last is what went
		# wrong, and anything in between is just another state, so it stays grey. Half on is
		# neither of them yet and takes the warning colour, outranking the state as the dash
		# outranks the index. A two-state cycle — the usual one — is simply green then red.
		get shownVariant
			return 'neutral' unless store.variant == 'colored'
			return 'warning' if store.indeterminate
			return 'success' if store.at == 0
			store.at == store.items.length - 1 ? 'danger' : 'neutral'

		# what a page is handed on every change
		get detail # type: { index: number, state: string, label: string, indeterminate: boolean, variant: string }
			{
				index: store.at
				state: store.currentState
				label: store.currentLabel
				indeterminate: store.indeterminate
				variant: store.shownVariant
			}
	}
).actions(do(store)
	{
		...storeActions(store)

		setIndex: do(index) store.index = index

		setIndeterminate: do(on) store.indeterminate = !!on

		# Step to the next state, round to the first again at the end. A half-on button settles
		# to the state its index already names rather than moving on: the press is answering
		# "which of these is it?", and the answer is the one it is showing.
		advance: do
			if store.indeterminate
				store.indeterminate = no
				return
			store.index = store.nextAt
	}
)

# A CycleButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createCycleButtonStore = storeFactory(CycleButtonStore)
