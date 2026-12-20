import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a SplitView shows: two panes with a bar between them that can be dragged to change
# how the room is shared. The size is held as a percentage, so a split stays where it looks like
# it is when the window changes size.
export const SplitViewStore = types.model('SplitViewStore', {
	# how much of the room the first pane takes, as a percentage
	split: types.optional(types.number, 50)
	# the least the first pane can be given, as a percentage
	min: types.optional(types.number, 10)
	# the most the first pane can be given, as a percentage
	max: types.optional(types.number, 90)
	# one pane above the other rather than side by side
	vertical: types.optional(types.boolean, no)
	# the bar can be dragged. Off, it is only a line between the panes.
	resizable: types.optional(types.boolean, yes)
	# the first pane can be folded away entirely, by dragging the bar past the minimum or
	# pressing Enter on it
	collapsible: types.optional(types.boolean, no)
	# the first pane is folded away
	collapsed: types.optional(types.boolean, no)
	# the bar is drawn with a grip, so it reads as something to take hold of
	gripper: types.optional(types.boolean, no)
	# what the bar is called, for a screen reader
	label: types.optional(types.string, '')
	# how far one arrow key moves the bar, as a percentage
	step: types.optional(types.number, 5)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# the split pulled inside its bounds — what the panes are actually drawn at
		get boundedSplit
			return 0 if store.collapsed
			Math.min(Math.max(store.split, store.min), Math.max(store.min, store.max))

		get firstSize
			"{store.boundedSplit}%"

		get secondSize
			"{100 - store.boundedSplit}%"

		get splitterClass
			store.vertical ? 'spectrum-SplitView--vertical' : ''

		get canDrag
			store.resizable and !store.disabled

		get orientation
			store.vertical ? 'horizontal' : 'vertical'

		# the bar's position for a screen reader, which reads it as a separator with a value
		get ariaValueNow
			Math.round(store.boundedSplit)
	}
).actions(do(store)
	{
		...storeActions(store)
		# Moves the bar to a percentage. Dragging past the minimum folds the first pane away
		# when that is allowed, and dragging back out unfolds it.
		setSplit: do(percent)
			const next = Number(percent)
			return if Number.isNaN(next)
			if store.collapsible and next < store.min / 2
				store.set('collapsed', yes)
				return
			store.set('collapsed', no)
			store.set('split', Math.min(Math.max(next, store.min), Math.max(store.min, store.max)))
		# type: (percent: number) => unknown
		# Moves the bar by `by` steps.
		nudge: do(by)
			store.setSplit(store.boundedSplit + by * (store.step > 0 ? store.step : 5))
		# type: (by: number) => unknown
		# Folds the first pane away, or brings it back.
		toggleCollapsed: do
			return unless store.collapsible
			store.set('collapsed', !store.collapsed)
		# type: () => unknown
	}
)

# A SplitViewStore from loose values (invalid ones are dropped instead of throwing).
export const createSplitViewStore = storeFactory(SplitViewStore)
