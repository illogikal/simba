# All of the SplitView's styles: Spectrum's splitview CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './split-view.styles'
import { SplitViewStore } from './split-view.store'
import { connectStore } from '../../lib/store-tag'

export * from './split-view.store'

# Spectrum split view: two panes with a bar between them that shares the room out. Its own data
# lives in a SplitViewStore (split-view.store.imba).
#
#   <SplitView label='List and detail' split=30 min=20 max=70>
#       <div> list
#       <div> detail
#
#   <SplitView vertical collapsible gripper split=40>
#       <div> above
#       <div> below
#
# The two children are the panes, in order. The bar between them is a `separator` with a
# position, which is what a screen reader reads and what the arrow keys, Home and End move;
# Enter folds the first pane away where that is allowed, which is also what dragging the bar
# past the first pane's minimum does.
#
# The split is kept as a percentage rather than pixels, so a window that changes size leaves
# the panes looking the way they were left.
export tag SplitView
	get dragging
		!!#dragging

	def focus
		$splitter and $splitter.focus!

	def report ended
		emit((ended ? 'change' : 'input'), { split: store.boundedSplit, collapsed: store.collapsed })

	# The gesture is on the bar, fitted to the whole view: `@touch.fit` has already turned the
	# pointer into a point from 0 to 100 across the view by the time this runs, so the bar only
	# has to follow it — and it keeps following after the pointer leaves the bar, which is what
	# a drag across a window needs.
	def handleTouch e
		return unless store.canDrag
		#dragging = !e.ended?
		store.setSplit(store.vertical ? e.y : e.x)
		report(!!e.ended?)

	def handleKeydown e
		return unless store.canDrag
		const back = store.vertical ? 'ArrowUp' : 'ArrowLeft'
		const forward = store.vertical ? 'ArrowDown' : 'ArrowRight'
		if e.key == back
			e.preventDefault!
			store.nudge(-1)
			report(yes)
		elif e.key == forward
			e.preventDefault!
			store.nudge(1)
			report(yes)
		elif e.key == 'Home'
			e.preventDefault!
			store.setSplit(store.min)
			report(yes)
		elif e.key == 'End'
			e.preventDefault!
			store.setSplit(store.max)
			report(yes)
		elif (e.key == 'Enter' or e.key == ' ') and store.collapsible
			e.preventDefault!
			store.toggleCollapsed!
			report(yes)

	def render
		<self.isn-SplitView.spectrum-SplitView.{store.splitterClass}
			.isn-SplitView--vertical=store.vertical
			.is-disabled=store.disabled
			.is-collapsed=store.collapsed
		>
			# A pane scrolls when what is in it does not fit, and a region that scrolls has to
			# be reachable by keyboard or there is no way to read the rest of it (axe:
			# scrollable-region-focusable).
			<div.spectrum-SplitView-pane.isn-SplitView-pane.isn-SplitView-pane--first
				tabIndex='0'
				style="flex-basis: {store.firstSize}"
			>
				<slot name='first'>
			<div$splitter.spectrum-SplitView-splitter.isn-SplitView-splitter
				.is-draggable=store.canDrag
				.is-collapsed=store.collapsed
				.is-dragged=dragging
				role='separator'
				tabIndex=(store.canDrag ? '0' : null)
				ariaOrientation=store.orientation
				ariaValueNow=String(store.ariaValueNow)
				ariaValueMin=String(store.min)
				ariaValueMax=String(store.max)
				ariaLabel=(store.label or null)
				ariaDisabled=(store.disabled ? 'true' : null)
				@keydown=handleKeydown
				@touch.fit(self, 0, 100, 0.1)=handleTouch
			>
				if store.gripper
					<div.spectrum-SplitView-gripper>
			<div.spectrum-SplitView-pane.isn-SplitView-pane.isn-SplitView-pane--second
				tabIndex='0'
				style="flex-basis: {store.secondSize}"
			>
				<slot name='second'>

connectStore(SplitView, SplitViewStore)
