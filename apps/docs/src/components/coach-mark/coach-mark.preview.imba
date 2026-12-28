import { CoachMark, CoachMarkStore } from 'simba/coach-mark'
import { Button, createButtonStore } from 'simba/button'
import { Checkbox, createCheckboxStore } from 'simba/checkbox'
import { CoachIndicator } from 'simba/coach-indicator'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a CoachMark for the docs from the playground's values (see coach-mark.docs.ts),
# carried into the tag by one CoachMarkStore.
#
# A coach mark holds a tour's own words and a tour's own buttons, so an empty one would show
# nothing of what it is for. These stand in for them: a line about the thing being pointed at,
# and the two buttons that move a tour along.
#
# The checkbox and the button above it both put the card up and take it down, which is what a
# page does with one: a tour reaches a stop and the mark appears. The playground's own `open`
# switch does the same thing, and all three stay in step because they are the one field.
#
# The picture is whatever URL the playground holds — `/images/coach-mark.svg` to start with,
# which the docs server keeps in `public/images`. Type another one in and it loads.
export tag CoachMarkPreview
	prop values = {}
	prop styleText = ''

	store = CoachMarkStore.create!
	previousStore = createButtonStore({ treatment: 'outline', size: 'S' })
	nextStore = createButtonStore({ variant: 'accent', size: 'S' })
	toggleStore = createButtonStore({ treatment: 'outline', size: 'S' })
	showStore = createCheckboxStore({})

	#applied = {}

	def render
		# only what the playground changed, so the checkbox and the button are not undone by
		# the next render (see docs/preview-values.ts)
		# `anchored` is the demo's, not the store's: it puts a coach indicator beside the controls
		# and points the mark at it
		const { anchored, ...rest } = values
		const changed = changedValues(#applied, rest)
		if changed
			#applied = { ...rest }
			store.update(changed)
		showStore.update({ checked: store.open, label: t('components.coach-mark.demo.show') })
		toggleStore.update({ label: t(store.open ? 'components.coach-mark.demo.hide' : 'components.coach-mark.demo.show') })
		previousStore.update({ label: t('components.coach-mark.demo.previous') })
		nextStore.update({ label: t('components.coach-mark.demo.next') })
		<self.docs-CoachMarkDemo>
			<div.docs-CoachMarkDemo-controls>
				<Button store=toggleStore @click=store.toggle!>
				if anchored
					<CoachIndicator#docs-CoachMarkDemo-dot>
			<CoachMark store=store style=styleText anchor=(anchored ? '#docs-CoachMarkDemo-dot' : null)>
				t('components.coach-mark.demo.body')
				<div slot='footer'>
					<Button store=previousStore>
					<Button store=nextStore>
