# All of the Rating's styles: Spectrum's rating CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section.
import './rating.styles'
import { RatingStore } from './rating.store'
import { connectStore } from '../../lib/store-tag'

export * from './rating.store'

# Spectrum rating: a row of stars, some of them filled. Its own data lives in a RatingStore
# (rating.store.imba).
#
#   <Rating label='Rate this film' value=3 @change=(do save($1.detail.value))>
#   <Rating label='Average score' value=4 readOnly>
#   <Rating store=myStore max=10 emphasized>
#
# It is a slider, not a set of radio buttons: `role='slider'` with a value from 0 to `max`, so
# a reader hears "3 of 5" rather than five separate stars, and the arrow keys work the way they
# do everywhere else. Home and End go to no stars and all of them; pressing a star sets the
# rating to it, and pressing the star that is already the last filled one clears the rating —
# which is the only way back to nothing with a pointer.
#
# Read-only is ours, not the platform's: there is no readonly state for this, so the rating
# cannot be changed and `aria-readonly` says why.
export tag Rating
	def rate value
		return if store.inert
		return if value == store.boundedValue and value == 0
		store.rate(value)
		emit('change', { value: store.boundedValue })

	# pressing the last filled star clears the rating: nothing else gets you back to none
	def handleStar at
		return if store.inert
		rate(at == store.boundedValue ? 0 : at)

	def handleKeydown e
		return if store.inert
		const value = store.boundedValue
		if e.key == 'ArrowRight' or e.key == 'ArrowUp'
			e.preventDefault!
			rate(Math.min(value + 1, store.max))
		elif e.key == 'ArrowLeft' or e.key == 'ArrowDown'
			e.preventDefault!
			rate(Math.max(value - 1, 0))
		elif e.key == 'Home'
			e.preventDefault!
			rate(0)
		elif e.key == 'End'
			e.preventDefault!
			rate(store.max)

	def handleFocus
		#focused = yes

	def handleBlur
		#focused = no

	def render
		<self.isn-Rating>
			<div.spectrum-Rating
				.spectrum-Rating--emphasized=store.emphasized
				.is-disabled=store.disabled
				.is-readOnly=store.readOnly
				.is-focused=#focused
				role='slider'
				tabIndex=(store.disabled ? null : '0')
				ariaValueNow=String(store.boundedValue)
				ariaValueMin='0'
				ariaValueMax=String(store.max)
				ariaValueText=store.valueText
				ariaLabel=(store.label or null)
				aria-readonly=(store.readOnly ? 'true' : 'false')
				ariaDisabled=(store.disabled ? 'true' : null)
				@keydown=handleKeydown
				@focus=handleFocus
				@blur=handleBlur
			>
				# The value a form would send, and nothing else: `type='hidden'`, not a range.
				# A range inside the slider is a second interactive thing inside the first,
				# which is what axe calls nested-interactive — and it is true, whatever the
				# tabindex says: the row of stars above is what the reader works, and this is
				# only here so the rating posts with the rest of the form.
				<input$input.spectrum-Rating-input
					type='hidden'
					value=String(store.boundedValue)
					name=(store.name or null)
					disabled=store.disabled
				>
				for star in store.stars
					# Each star is one span wearing Spectrum's icon class, holding both marks:
					# Spectrum shows the filled one and hides the hollow one by class, rather
					# than the markup changing as the rating does.
					<span.spectrum-Rating-icon
						.is-selected=star.selected
						.is-currentValue=star.current
						ariaHidden='true'
						@click=(handleStar(star.at))
					>
						<svg.spectrum-Rating-starActive
							viewBox='0 0 18 18'
							width='18'
							height='18'
							fill='currentColor'
							focusable='false'
							aria-hidden='true'
						>
							<path d='M9 1.6l2.3 4.7 5.2.8-3.8 3.7.9 5.2L9 13.5l-4.6 2.5.9-5.2L1.5 7.1l5.2-.8z'>
						<svg.spectrum-Rating-starInactive
							viewBox='0 0 18 18'
							width='18'
							height='18'
							fill='none'
							stroke='currentColor'
							stroke-width='1.3'
							stroke-linejoin='round'
							focusable='false'
							aria-hidden='true'
						>
							<path d='M9 1.6l2.3 4.7 5.2.8-3.8 3.7.9 5.2L9 13.5l-4.6 2.5.9-5.2L1.5 7.1l5.2-.8z'>

connectStore(Rating, RatingStore)
