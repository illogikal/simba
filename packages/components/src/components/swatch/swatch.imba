# All of the Swatch's styles: Spectrum's swatch CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section.
import './swatch.styles'
import { SwatchStore } from './swatch.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './swatch.store'

# Spectrum swatch: one colour, or one image, as a small block the reader can pick. Its own data
# lives in a SwatchStore (swatch.store.imba).
#
#   <Swatch color='#4bcf7f' label='Celery'>
#   <Swatch color='var(--brand)' selected @click=(do pick('brand'))>
#   <Swatch image='/linen.png' label='Linen' shape='rectangle'>
#   <Swatch nothing label='No fill'>
#
# Several of them go in a SwatchGroup (swatch-group/), which lays them out and moves between
# them with the arrow keys.
#
# The swatch is the tag itself rather than a <button> inside a wrapper: Spectrum's own rules are
# written for one element carrying `.spectrum-Swatch`, and a swatch that is its own element is
# what a page can lay out, size and put in a grid. It still answers to a keyboard and still says
# what it is, through `role` and a label, rather than through a <button> element.
export tag Swatch
	def handleClick e
		return if store.disabled
		# The press is reported once, with what the swatch stands for. The press itself would
		# carry on past the swatch as well, and a group listening for one would get two —
		# picking the colour and then unpicking it.
		e.stopPropagation!
		emit('click', { value: store.key, color: store.color })

	# Enter and Space are what a button answers to, and this is one in everything but its tag
	# name, so it answers to them too.
	def handleKeydown e
		return if store.disabled
		return unless e.key == 'Enter' or e.key == ' '
		e.preventDefault!
		handleClick(e)

	# A swatch inside a SwatchGroup is given its place in the group's one tab stop, so the tab
	# index is only set here for a swatch standing on its own. A disabled one is no stop at all.
	def rendered
		if store.disabled
			self.removeAttribute('tabindex')
		elif !self.hasAttribute('tabindex')
			self.tabIndex = 0

	def render
		<self.spectrum-Swatch.{store.sizeClass}.{store.shapeClass}.{store.roundingClass}.{store.borderClass}
			.is-selected=store.selected
			.is-nothing=store.nothing
			.is-mixedValue=store.mixed
			.is-image=store.showsImage
			.is-disabled=store.disabled
			role='button'
			ariaLabel=store.accessibleLabel
			ariaPressed=(store.selected ? 'true' : 'false')
			ariaDisabled=(store.disabled ? 'true' : null)
			@keydown=handleKeydown
		>
			# The press is taken on the fill rather than on the swatch itself, and the fill covers
			# the whole of it. What this tag sends out is a 'click' of its own, dispatched on the
			# swatch: a handler on the swatch would hear that one too and send another, round and
			# round. From the fill it only ever hears the real press, and the one it sends goes
			# up past it to the group and the page.
			<div.spectrum-Swatch-fill style=store.fillStyle @click=handleClick>
				if store.showsImage
					# Spectrum paints an image as a real one inside the fill rather than as a
					# background, so it is sized and cropped like any other picture.
					<img.spectrum-Swatch-image
						src=store.image
						alt=''
						aria-hidden='true'
					>
			if store.mixed
				# Spectrum's own dash, by name from the UI icon set: "it depends which one",
				# rather than a colour of its own.
				<svg.spectrum-Swatch-mixedValueIcon.spectrum-Swatch-mixed.spectrum-UIIcon.spectrum-UIIcon-Dash100
					viewBox=uiIconBox('Dash100')
					focusable='false'
					aria-hidden='true'
				>
					for part in uiIcon('Dash100')
						<path d=part.d transform=part.transform
							.spectrum-UIIcon--medium=(part.scale == 'medium')
							.spectrum-UIIcon--large=(part.scale == 'large')
						>
			elif store.disabled
				# Spectrum's own crossed-out mark comes from the workflow set rather than the
				# UI one: the UI icons have no such mark, and nothing here is drawn by hand.
				<Icon.spectrum-Swatch-disabledIcon.spectrum-Swatch-disabled
					name='Cancel'
					size='S'
					decorative=yes
				>

connectStore(Swatch, SwatchStore)
