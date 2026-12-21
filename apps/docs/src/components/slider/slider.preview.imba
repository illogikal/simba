import { Slider, SliderStore } from 'simba/slider'
import { changedValues } from '../../docs/preview-values'

# Renders a Slider for the docs from the playground's values (see slider.docs.ts), carried into
# the tag by one SliderStore.
#
# The slider moves its own handles, so the playground's `value` and `secondValue` fields follow
# them as they are dragged.
export tag SliderPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SliderStore.create!

	#applied = {}

	def moved e
		return unless change
		const detail = e.detail or {}
		#applied = { ...#applied, value: detail.value, secondValue: detail.secondValue ?? #applied.secondValue }
		change('value', detail.value)
		change('secondValue', detail.secondValue) if detail.secondValue?

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-SliderDemo>
			<Slider store=store style=styleText @change=moved>

global css .docs-SliderDemo
	inline-size: min(320px, 100%)
