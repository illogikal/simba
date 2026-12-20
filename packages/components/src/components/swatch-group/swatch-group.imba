# All of the SwatchGroup's styles: Spectrum's swatch group CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './swatch-group.styles'
import { SwatchGroupStore } from './swatch-group.store'
import { connectStore } from '../../lib/store-tag'
import { Swatch } from '../swatch/swatch'

export * from './swatch-group.store'

# Spectrum swatch group: several swatches laid out in a grid, wrapping onto the next line as
# they run out of room. Its own data lives in a SwatchGroupStore (swatch-group.store.imba).
#
#   <SwatchGroup colors='#4bcf7f, #0af, #f50' @change=(do pick($1.detail.value))>
#   <SwatchGroup colors=palette density='compact' border='none'>
#   <SwatchGroup>
#   	<Swatch color='#4bcf7f' label='Celery'>
#   	<Swatch image='/linen.png' label='Linen'>
#
# The colours can come from the store, as `colors`, or the page can write `<Swatch>` children
# itself. Children win: a page with its own names and images for each colour should not have to
# flatten them into a string first, and the group then only lays them out.
#
# The group is one tab stop, and the arrow keys move between the swatches inside it, which is
# how a grid of colour is got through with a keyboard.
export tag SwatchGroup
	get swatchElements
		Array.from(self.querySelectorAll('.isn-Swatch-button'))

	def handleKeydown e
		const by = switch e.key
			when 'ArrowRight', 'ArrowDown' then 1
			when 'ArrowLeft', 'ArrowUp' then -1
			else 0
		return unless by
		return if store.count == 0
		e.preventDefault!
		store.move(by)
		const next = swatchElements[store.activeIndex]
		next and next.focus!

	def picked name, e
		# the swatch reports its own press, and that event would carry on past the group to the
		# page, which is listening for the group's: one press, two events
		e and e.stopPropagation!
		store.select(name)
		emit('change', { value: name, selected: store.selectedItems })

	def render
		<self.isn-SwatchGroup.spectrum-SwatchGroup.{store.densityClass}
			.is-disabled=store.disabled
			role='group'
			ariaLabel=(store.label or null)
			@keydown=handleKeydown
		>
			<slot>
				for color, index in store.items
					<Swatch.isn-SwatchGroup-item
						color=color
						value=color
						size=store.size
						border=store.border
						rounding=store.rounding
						selected=store.isSelected(color)
						disabled=store.disabled
						tabIndex=(index == store.activeIndex ? 0 : -1)
						@click=picked(color, e)
						@focusin=store.focusAt(index)
					>

connectStore(SwatchGroup, SwatchGroupStore)
