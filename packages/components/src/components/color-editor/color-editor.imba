# All of the ColorEditor's styles: its own rules (Spectrum has no color picker of its own).
import './color-editor.styles'
import { ColorEditorStore } from './color-editor.store'
import { connectStore } from '../../lib/store-tag'
import { SwatchGroup } from '../swatch-group/swatch-group'
import { ColorArea } from '../color-area/color-area'
import { ColorSlider } from '../color-slider/color-slider'
import { ColorWheel } from '../color-wheel/color-wheel'
import { ActionButton } from '../action-button/action-button'
import { Picker } from '../picker/picker'
import { Tooltip } from '../tooltip/tooltip'
import { COLOR_SPACES } from '../../lib/color'
import { strings } from '../../lib/strings'

export * from './color-editor.store'

# Whether this browser can pick a color from the screen. Asked once: it doesn't change.
export def hasEyedropper
	typeof window != 'undefined' and typeof window.EyeDropper == 'function'

# The pieces of a color picker, laid out on the page rather than in a popover: the page's own
# colors, the recent ones, a square for the rest of the color with a hue slider under it or a
# ring around it, an alpha slider, an eyedropper, and a choice of color space.
#
#   <ColorEditor label='Accent' value='#663399' @change=(do accent = $1.detail.color)>
#   <ColorEditor variant='wheel' palette='#663399, #2680eb' recent>
#
# A ColorField opens one of these in its popover; a page that wants the picker always open — a
# theme editor, a drawing tool's side panel — puts one on the page itself.
#
# `change` carries the color and what it is in every format (`lib/color.ts`'s `colorDetail`,
# plus `color`, written in `format`); `input` carries the same while something is still moving.
export tag ColorEditor
	# the eyedropper's own promise, while it is out: a second press doesn't open a second one
	#sampling = no

	get showsEyedropper
		store.eyedropper and !store.disabled and hasEyedropper!

	get spaceOptions
		COLOR_SPACES.map(do(space) "{space}={space.toUpperCase!}").join('\n')

	# Everything inside — the square, the sliders, the ring, the swatches — sends `input` and
	# `change` of its own, with its own detail. Each is stopped here, and the page hears this
	# tag's own event with the whole color in it.
	def took color, ended
		return if store.disabled
		store.picks(color)
		store.remember(store.normalised) if ended
		emit((ended ? 'change' : 'input'), store.detail)

	def handlePiece e
		e.stopPropagation!
		const detail = e.detail
		return unless detail and typeof detail == 'object'
		took(detail.color, e.type == 'change')

	# The ring hands over a hue only; the rest of the color stays where it was.
	def handleRing e
		e.stopPropagation!
		return if store.disabled
		const hue = e.detail and e.detail.hue
		return unless typeof hue == 'number'
		store.turns(hue)
		const ended = e.type == 'change'
		store.remember(store.normalised) if ended
		emit((ended ? 'change' : 'input'), store.detail)

	def handleSwatch e
		e.stopPropagation!
		const color = e.detail and (e.detail.color or e.detail.value)
		took(color, yes) if color

	# The screen's own color under the pointer. The browser asks the reader to click somewhere;
	# Escape or a click on nothing rejects the promise, and that is not an error worth showing.
	def sample
		return if #sampling or !showsEyedropper
		#sampling = yes
		try
			const dropper = new window.EyeDropper
			const found = await dropper.open!
			took(found.sRGBHex, yes) if found and found.sRGBHex
		catch error
			null
		#sampling = no
		imba.commit!

	def handleSpace e
		e.stopPropagation!
		const space = e.detail and e.detail.value
		return unless space
		store.set('colorSpace', space)
		emit('change', store.detail)

	def stopOpen e
		# the space menu's own `open`; a page listening for ours shouldn't hear it
		e.stopPropagation!
		emit('menu', !!e.detail)

	def render
		const picked = store.picked
		<self.spectrum-ColorEditor
			role='group'
			ariaLabel=(store.label or strings.color)
			.is-disabled=store.disabled
			style="--mod-color-editor-size: {store.size}"
		>
			if store.paletteColors.length
				# the page's own colors first: the ones it uses over and over are worth one press
				<SwatchGroup.spectrum-ColorEditor-palette
					colors=store.palette
					label=(store.label ? "{store.label}: {strings.colors}" : strings.colors)
					selected=store.normalised
					size='M'
					@change=handleSwatch
				>
			if store.showsRecent
				<div.spectrum-ColorEditor-recent>
					<span.spectrum-ColorEditor-heading ariaHidden='true'> strings.recent
					<SwatchGroup.spectrum-ColorEditor-recentColors
						colors=store.recentColors
						label=strings.recentColors
						selected=store.normalised
						size='S'
						@change=handleSwatch
					>
			if store.variant == 'wheel'
				<ColorWheel.spectrum-ColorEditor-wheel
					hue=picked.hue
					colorSpace=store.colorSpace
					format=store.format
					size=store.wheelSize
					disabled=store.disabled
					@input=handleRing
					@change=handleRing
				>
					<ColorArea.spectrum-ColorEditor-area
						hue=picked.hue
						x=picked.x
						y=picked.y
						alpha=picked.alpha
						colorSpace=store.colorSpace
						format=store.format
						size='100%'
						disabled=store.disabled
						@input=handlePiece
						@change=handlePiece
					>
			else
				<ColorArea.spectrum-ColorEditor-area
					hue=picked.hue
					x=picked.x
					y=picked.y
					alpha=picked.alpha
					colorSpace=store.colorSpace
					format=store.format
					size=store.size
					disabled=store.disabled
					@input=handlePiece
					@change=handlePiece
				>
				<ColorSlider.spectrum-ColorEditor-track
					channel='hue'
					hue=picked.hue
					x=picked.x
					y=picked.y
					alpha=picked.alpha
					colorSpace=store.colorSpace
					format=store.format
					length=store.size
					disabled=store.disabled
					@input=handlePiece
					@change=handlePiece
				>
			if store.alpha
				<ColorSlider.spectrum-ColorEditor-track
					channel='alpha'
					hue=picked.hue
					x=picked.x
					y=picked.y
					alpha=picked.alpha
					colorSpace=store.colorSpace
					format=store.format
					length=store.size
					disabled=store.disabled
					@input=handlePiece
					@change=handlePiece
				>
			if showsEyedropper or store.spacePicker
				<div.spectrum-ColorEditor-tools>
					if store.spacePicker
						<Picker.spectrum-ColorEditor-space
							label=strings.colorSpace
							value=store.colorSpace
							options=spaceOptions
							size='S'
							disabled=store.disabled
							@open=stopOpen
							@change=handleSpace
						>
					if showsEyedropper
						# The button is named for what it is; the tooltip says what it does, for
						# the eye on hover and focus, and for a screen reader as its description.
						<Tooltip.spectrum-ColorEditor-eyedropperTip label=strings.eyedropperHint>
							<ActionButton.spectrum-ColorEditor-eyedropper
								icon='Eyedropper'
								label=strings.eyedropper
								hideLabel=yes
								quiet=yes
								size='S'
								toggles=no
								@click.stop=sample
							>

connectStore(ColorEditor, ColorEditorStore)
