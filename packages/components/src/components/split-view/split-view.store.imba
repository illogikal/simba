import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a SplitView shows: two to four panes with a bar between each pair, dragged to change
# how the room is shared. Sizes are held as percentages, so a split stays where it looks like it
# is when the window changes size.
#
# Two panes keep using `split`, the first pane's share, which is what the arrow keys, the folding
# and the docs playground all work in. Three or four use `sizes`, one percentage per pane; with
# `sizes` empty they start out sharing the room equally.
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
	# a pane either side of the bar can be folded away entirely, by dragging the bar past that
	# pane's minimum or pressing Enter on it. Folding is a two-pane thing: with three or four the
	# panes resize but none folds away.
	collapsible: types.optional(types.boolean, no)
	# a pane is folded away
	collapsed: types.optional(types.boolean, no)
	# which pane is folded: the one before the bar or the one after it
	collapsedSide: types.optional(types.enumeration('SplitViewCollapsedSide', ['start', 'end']), 'start')
	# one percentage per pane, for three or four of them. Empty, or the wrong length for the panes
	# there are, means share the room equally — and two panes always use `split` instead.
	sizes: types.optional(types.array(types.number), [])
	# the bar is drawn with a grip, so it reads as something to take hold of
	gripper: types.optional(types.boolean, yes)
	# what the bar is called, for a screen reader
	label: types.optional(types.string, '')
	# how far one arrow key moves the bar, as a percentage
	step: types.optional(types.number, 5)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# the split pulled inside its bounds — what two panes are actually drawn at. A folded pane
		# is the one side given nothing at all, which is either end of the range.
		get boundedSplit
			if store.collapsed
				return store.collapsedSide == 'end' ? 100 : 0
			Math.min(Math.max(store.split, store.min), Math.max(store.min, store.max))

		get firstSize
			"{store.boundedSplit}%"

		get secondSize
			"{100 - store.boundedSplit}%"

		# The share each pane takes, for `count` of them. Two panes read `split`, so everything
		# already written keeps working; more read `sizes`, falling back to an equal share.
		sizesFor: do(count)
			const n = Math.min(4, Math.max(2, Math.round(count or 2)))
			return [store.boundedSplit, 100 - store.boundedSplit] if n == 2
			const given = store.sizes.slice!
			return new Array(n).fill(100 / n) unless given.length == n
			const total = given.reduce((do(sum, value) sum + value), 0)
			return new Array(n).fill(100 / n) unless total > 0
			given.map(do(value) (value / total) * 100)
		# type: (count: number) => number[]

		# Where each bar sits, as a percentage across the view: the shares before it added up.
		boundariesFor: do(count)
			const shares = store.sizesFor(count)
			let running = 0
			shares.slice(0, -1).map(do(share)
				running += share
				running
			)
		# type: (count: number) => number[]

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
		# Moves the bar to a percentage. Dragging past either end folds the pane on that side away
		# when that is allowed — past the first pane's minimum folds the first, past the second
		# pane's folds the second — and dragging back out unfolds it.
		setSplit: do(percent)
			const next = Number(percent)
			return if Number.isNaN(next)
			const high = Math.max(store.min, store.max)
			if store.collapsible and next < store.min / 2
				store.set('collapsedSide', 'start')
				store.set('collapsed', yes)
				return
			if store.collapsible and next > high + (100 - high) / 2
				store.set('collapsedSide', 'end')
				store.set('collapsed', yes)
				return
			store.set('collapsed', no)
			store.set('split', Math.min(Math.max(next, store.min), Math.max(high, store.min)))
		# type: (percent: number) => unknown
		# Moves the bar at `index` to a percentage across the view, for `count` panes. Two panes
		# are the `split` above; more share the move between the panes either side of that bar, so
		# the panes beyond it stay where they are.
		moveBoundary: do(index, percent, count)
			const n = Math.min(4, Math.max(2, Math.round(count or 2)))
			return store.setSplit(percent) if n == 2
			const next = Number(percent)
			return if Number.isNaN(next)
			const shares = store.sizesFor(n).slice!
			const before = shares.slice(0, index).reduce((do(sum, value) sum + value), 0)
			const pair = shares[index] + shares[index + 1]
			const low = before + store.min
			const high = before + pair - store.min
			const at = Math.min(Math.max(next, Math.min(low, high)), Math.max(low, high))
			shares[index] = at - before
			shares[index + 1] = pair - shares[index]
			store.set('sizes', shares)
		# type: (index: number, percent: number, count: number) => unknown
		# Moves the bar at `index` by `by` steps, for `count` panes.
		nudge: do(by, index = 0, count = 2)
			const step = by * (store.step > 0 ? store.step : 5)
			const n = Math.min(4, Math.max(2, Math.round(count or 2)))
			return store.setSplit(store.boundedSplit + step) if n == 2
			const at = store.boundariesFor(n)[index] or 0
			store.moveBoundary(index, at + step, n)
		# type: (by: number, index?: number, count?: number) => unknown
		# Folds a pane away, or brings it back. `side` says which one: the pane before the bar or
		# the one after it. Folded already, it unfolds whichever side is folded.
		toggleCollapsed: do(side = null)
			return unless store.collapsible
			if store.collapsed
				store.set('collapsed', no)
				return
			store.set('collapsedSide', side == 'end' ? 'end' : 'start')
			store.set('collapsed', yes)
		# type: (side?: 'start' | 'end' | null) => unknown
	}
)

# A SplitViewStore from loose values (invalid ones are dropped instead of throwing).
export const createSplitViewStore = storeFactory(SplitViewStore)
