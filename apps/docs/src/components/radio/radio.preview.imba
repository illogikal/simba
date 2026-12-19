import { Radio, RadioGroup, RadioGroupStore } from 'simba/radio'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a RadioGroup for the docs from the playground's values (see radio.docs.ts), carried
# into the tag by one RadioGroupStore.
#
# The buttons are the page's own — a group is nothing without them — so the demo writes three
# and lets the group hand them their size, treatment and state. Picking one changes the
# group's value, which the playground's `value` field follows.
export tag RadioPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = RadioGroupStore.create!

	#applied = {}

	def chose e
		return unless change
		#applied = { ...#applied, value: e.detail.value }
		change('value', e.detail.value)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<RadioGroup store=store style=styleText @change=chose>
				<Radio label=t("components.radio.demo.email") value='email'>
				<Radio label=t("components.radio.demo.text") value='text'>
				<Radio label=t("components.radio.demo.none") value='none'>
