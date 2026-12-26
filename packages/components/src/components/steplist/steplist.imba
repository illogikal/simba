# All of the Steplist's styles: Spectrum's steplist CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './steplist.styles'
# Spectrum's tooltip CSS, for the step tooltips (`u-tooltip-showOnHover`): Steplist draws
# Spectrum's tooltip markup and had none of its rules, so the tooltips never showed
import '../tooltip/tooltip.styles'
import '../../lib/press.styles'
import { SteplistStore } from './steplist.store'
import { connectStore } from '../../lib/store-tag'

export * from './steplist.store'

# Spectrum steplist: how far through something the reader is — a checkout, a wizard, a form in
# parts. Its own data lives in a SteplistStore (steplist.store.imba).
#
#   <Steplist steps='Choose a plan,Pay,Done' at=1 label='Checkout'>
#   <Steplist store=signup interactive @change=(do go($1.detail.at))>
#   <Steplist steps=stages small showLabels=no tooltip>
#
# The steps are one string — a line or a comma each, ending in `!` for one that cannot be
# jumped to. Everything before `at` is drawn as done, `at` is where the reader is, and the rest
# is ahead of them; a page moves the reader with `at` rather than marking each step itself.
#
# It is a `list` of `listitem`s, each saying which of how many it is, so a reader hears
# "step 2 of 4" rather than a row of dots. With `interactive` the markers are buttons: the
# arrow keys walk them, Enter and Space go, and a step that cannot be jumped to is skipped.
export tag Steplist
	get markers
		return [] unless self.querySelectorAll
		Array.from(self.querySelectorAll('.spectrum-Steplist-markerTarget'))

	def goTo at
		const was = store.boundedAt
		store.goTo(at)
		emit('change', { at: store.boundedAt, label: store.currentLabel }) if store.boundedAt != was

	def handleKeydown e
		return unless store.interactive
		const step = e.key == 'ArrowRight' or e.key == 'ArrowDown' ? 1 : (e.key == 'ArrowLeft' or e.key == 'ArrowUp' ? -1 : 0)
		return unless step
		e.preventDefault!
		# the next one that can be jumped to, not simply the next one
		let at = store.boundedAt + step
		while store.items[at] and store.items[at].disabled
			at += step
		return unless store.items[at]
		goTo(at)
		const marker = markers[at]
		marker and marker.focus!

	def render
		<self.spectrum-Steplist
			.spectrum-Steplist--small=store.small
			.spectrum-Steplist--interactive=store.interactive
			role='list'
			ariaLabel=(store.label or null)
			@keydown=handleKeydown
		>
			for item in store.items
				const state = store.stateOf(item.at)
				<div.spectrum-Steplist-item
					.is-complete=(state == 'complete')
					.is-selected=(state == 'current')
					.is-disabled=item.disabled
					.u-tooltip-showOnHover=store.tooltip
					role='listitem'
					aria-posinset=String(item.at + 1)
					aria-setsize=String(store.count)
					aria-current=(state == 'current' ? 'step' : 'false')
				>
					# In Spectrum's interactive steplist the label is inside the link with the marker,
					# so pressing the words goes to the step too, and its pointer says so. Here the
					# marker is the button, the one stop for the keyboard; the label is a second,
					# larger target for a pointer.
					if store.showLabels
						<span.spectrum-Steplist-label @click=(store.interactive and !item.disabled and goTo(item.at))> item.label
					# The marker is a button only where the steps can be jumped to; everywhere
					# else it is a mark, and a button nobody can press is a button that lies.
					if store.interactive
						<button.spectrum-Steplist-markerContainer.spectrum-Steplist-markerTarget.spectrum-Pressable
							type='button'
							disabled=item.disabled
							tabIndex=(item.at == store.boundedAt ? '0' : '-1')
							ariaLabel=item.label
							@click=(goTo(item.at))
						>
							if store.tooltip
								<span.spectrum-Tooltip.spectrum-Tooltip--top.spectrum-Steplist-tooltip>
									<span.spectrum-Tooltip-label> item.label
									<span.spectrum-Tooltip-tip>
							<span.spectrum-Steplist-marker>
					else
						<span.spectrum-Steplist-markerContainer.spectrum-Steplist-markerTarget>
							if store.tooltip
								<span.spectrum-Tooltip.spectrum-Tooltip--top.spectrum-Steplist-tooltip>
									<span.spectrum-Tooltip-label> item.label
									<span.spectrum-Tooltip-tip>
							<span.spectrum-Steplist-marker>
					# the line to the next step; the last one has nothing to join
					if item.at < store.count - 1
						<span.spectrum-Steplist-segment>

connectStore(Steplist, SteplistStore)
