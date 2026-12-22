# All of the Swatch's styles: Spectrum's swatch CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section.
import './swatch.styles'
import '../../lib/press.styles'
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
# It is a button, because picking a colour is doing something, and it says what colour it is
# rather than leaving a screen reader with an unnamed square.
export tag Swatch
	def handleClick e
		return if store.disabled
		# The press is reported once, with what the swatch stands for. The button's own click
		# would carry on past the swatch as well, and a group listening for one press would get
		# two — picking the colour and then unpicking it.
		e.stopPropagation!
		emit('click', { value: store.key, color: store.color })

	def render
		<self.spectrum-Swatch-host>
			<button.spectrum-Swatch.spectrum-Swatch-button.spectrum-Pressable.{store.sizeClass}.{store.shapeClass}.{store.roundingClass}.{store.borderClass}
				.is-selected=store.selected
				.is-nothing=store.nothing
				.is-mixedValue=store.mixed
				.is-image=store.showsImage
				.is-disabled=store.disabled
				type='button'
				disabled=store.disabled
				ariaLabel=store.accessibleLabel
				ariaPressed=(store.selected ? 'true' : 'false')
				@click=handleClick
			>
				<span.spectrum-Swatch-fill style=store.fillStyle>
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
