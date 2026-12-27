# All of the SplitView's styles: Spectrum's splitview CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './split-view.styles'
import { SplitViewStore } from './split-view.store'
import { connectStore } from '../../lib/store-tag'
import { tabStop } from '../../lib/tab-stop'

export * from './split-view.store'

# Spectrum split view: two to four panes with a bar between each pair that shares the room out.
# Its own data lives in a SplitViewStore (split-view.store.imba).
#
#   <SplitView label='List and detail' split=30 min=20 max=70>
#       <div> list
#       <div> detail
#
#   <SplitView vertical collapsible gripper split=40>
#       <div> above
#       <div> below
#
#   <SplitView sizes=[40, 30, 30]>
#       <div> files
#       <div> editor
#       <div> preview
#
# The children are the panes, in order, and a bar appears between each pair of them — two of them
# make one bar, four make three. The view counts what it was given, up to four.
#
# Each bar is a `separator` with a position, which is what a screen reader reads and what the
# arrow keys, Home and End move; with two panes Enter folds away whichever of them the bar is
# nearer, where that is allowed, which is also what dragging the bar past that pane's minimum
# does. Folding is a two-pane thing: three or four panes resize but none folds away.
#
# The sizes are kept as percentages rather than pixels, so a window that changes size leaves the
# panes looking the way they were left.
export tag SplitView
	# How many panes the view was given, which it learns from its own children once they are
	# there. Two until then, which is what nearly every split view is.
	#count = 2
	# The bar being dragged, by its index, or nothing while none is.
	#dragging = null

	get dragging
		#dragging != null

	# The panes are the children the page passed; the bars are the ones this tag rendered itself.
	get paneElements
		Array.from(self.children).filter do(el)
			!el.classList.contains('spectrum-SplitView-splitter')

	get bars
		Math.max(0, #count - 1)

	def focus
		const bar = self.querySelector('.spectrum-SplitView-splitter')
		bar and bar.focus!

	def report ended, index = 0
		const detail = {
			split: store.boundedSplit
			collapsed: store.collapsed
			collapsedSide: store.collapsedSide
			sizes: store.sizesFor(#count)
			index: index
		}
		emit((ended ? 'change' : 'input'), detail)

	# Which pane this bar has folded away, if any. Only the bar between two panes can fold one,
	# and only when there are just the two of them.
	def foldedAt index
		return null unless store.collapsed and #count == 2 and index == 0
		store.collapsedSide == 'end' ? 'end' : 'start'

	# The gesture is on the bar, fitted to the whole view: `@touch.fit` has already turned the
	# pointer into a point from 0 to 100 across the view by the time this runs, so the bar only
	# has to follow it — and it keeps following after the pointer leaves the bar, which is what
	# a drag across a window needs.
	def handleTouch index, e
		return unless store.canDrag
		#dragging = e.ended? ? null : index
		store.moveBoundary(index, store.vertical ? e.y : e.x, #count)
		report(!!e.ended?, index)

	def handleKeydown index, e
		return unless store.canDrag
		const back = store.vertical ? 'ArrowUp' : 'ArrowLeft'
		const forward = store.vertical ? 'ArrowDown' : 'ArrowRight'
		if e.key == back
			e.preventDefault!
			store.nudge(-1, index, #count)
			report(yes, index)
		elif e.key == forward
			e.preventDefault!
			store.nudge(1, index, #count)
			report(yes, index)
		elif e.key == 'Home'
			e.preventDefault!
			store.moveBoundary(index, store.min, #count)
			report(yes, index)
		elif e.key == 'End'
			e.preventDefault!
			store.moveBoundary(index, store.max, #count)
			report(yes, index)
		elif (e.key == 'Enter' or e.key == ' ') and store.collapsible and #count == 2
			e.preventDefault!
			# Enter folds away the pane the bar is nearer, and folds it back.
			store.toggleCollapsed(store.boundedSplit > 50 ? 'end' : 'start')
			report(yes, index)

	# The panes belong to the page, so the view only tells them how much room they have and where
	# they sit: a share each, and a place in the row with the bars between them. The bars are
	# rendered after the panes, because that is where a slot puts whatever came with the tag, and
	# `order` puts them back between the panes where they are looked at.
	def rendered
		# a bar that can't be dragged is no tab stop
		for bar in (self.children or [])
			tabStop(bar, store.canDrag) if bar.classList and bar.classList.contains('spectrum-SplitView-splitter')
		const panes = paneElements
		const found = Math.min(4, panes.length)
		if found != #count and found > 0
			# Counting happens after a render, and a render cannot ask for another one while it is
			# still going on, so the one that draws the right number of bars is left for the tick
			# after this one. It only ever happens when the count has actually changed.
			#count = found
			Promise.resolve!.then(do imba.commit!)
			return
		const shares = #count > 1 ? store.sizesFor(#count) : [100]
		for pane, index in panes
			pane.classList.add('spectrum-SplitView-pane')
			pane.classList.toggle('spectrum-SplitView-pane--first', index == 0)
			pane.classList.toggle('spectrum-SplitView-pane--second', index == 1)
			# A pane scrolls when what is in it does not fit, and a region that scrolls has to be
			# reachable by keyboard or there is no way to read the rest of it (axe:
			# scrollable-region-focusable).
			pane.tabIndex = 0 unless pane.hasAttribute('tabindex')
			pane.style.flexBasis = "{shares[index] or 0}%"
			pane.style.order = String(index * 2)

	def render
		<self.spectrum-SplitView.{store.splitterClass}
			.is-disabled=store.disabled
			.is-collapsed=store.collapsed
			.is-collapsed-start=(store.collapsed and store.collapsedSide != 'end')
			.is-collapsed-end=(store.collapsed and store.collapsedSide == 'end')
		>
			<slot>
			for index in [0 ... bars]
				<div.spectrum-SplitView-splitter
					.is-draggable=store.canDrag
					.is-collapsed-start=(foldedAt(index) == 'start')
					.is-collapsed-end=(foldedAt(index) == 'end')
					.is-dragged=(#dragging == index)
					role='separator'
					tabIndex=(store.canDrag ? 0 : -1)
					ariaOrientation=store.orientation
					ariaValueNow=String(Math.round(store.boundariesFor(#count)[index] or 0))
					ariaValueMin=String(store.min)
					ariaValueMax=String(store.max)
					ariaLabel=(store.label or null)
					ariaDisabled=(store.disabled ? 'true' : null)
					style="order: {index * 2 + 1}"
					@keydown=handleKeydown(index, e)
					@touch.fit(self, 0, 100, 0.1)=handleTouch(index, e)
				>
					if store.gripper
						<div.spectrum-SplitView-gripper>

connectStore(SplitView, SplitViewStore)
