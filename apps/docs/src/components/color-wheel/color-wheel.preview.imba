import { ColorWheel, ColorWheelStore } from 'simba/color-wheel'
import { ColorArea, createColorAreaStore } from 'simba/color-area'
import { changedValues } from '../../docs/preview-values'
import { ColorReadout } from '../../docs/color-readout'

# Renders a ColorWheel for the docs from the playground's values (see color-wheel.docs.ts),
# carried into the tag by one ColorWheelStore, with the color it is picking shown underneath.
#
# With `withArea` on, a ColorArea sits in the hole in the middle — the pair an app actually
# ships — and the wheel's hue is pushed into it on every move, which is what the two components
# do for each other: the ring picks the hue, the square picks the rest of the color in it. The
# color shown is then the square's, since that is the one being picked.
export tag ColorWheelPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ColorWheelStore.create!
	area = createColorAreaStore({ size: '100%' })

	#applied = {}

	get nested
		!!values.withArea

	# Turning the ring in the page is the same as changing the hue in the playground — and the
	# color with it, since `color` works both ways and would otherwise sit there showing the
	# color the wheel used to be on.
	def turned e
		return unless change
		change('hue', e.detail.hue)
		change('color', e.detail.color) if e.detail.color

	def render
		# `withArea` is a control for the demo, not a field of the wheel's store
		const { withArea, ...rest } = values
		const changed = changedValues(#applied, rest)
		if changed
			#applied = { ...rest }
			store.update(changed)
		# the wheel hands its hue to whatever is nested in it, so only the rest is set here
		area.update({ colorSpace: store.colorSpace, format: store.format, disabled: store.disabled })
		<self.docs-ColorPreview>
			<ColorWheel store=store style=styleText @input=turned @change=turned>
				if nested
					<ColorArea store=area @input=imba.commit! @change=imba.commit!>
			<ColorReadout detail=(nested ? area.detail : store.detail)>
