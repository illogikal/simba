import { Calendar, CalendarStore } from 'simba/calendar'
import { changedValues } from '../../docs/preview-values'

# Renders a Calendar for the docs from the playground's values (see calendar.docs.ts), carried
# into the tag by one CalendarStore.
#
# Only what the playground changed is written into the store, so days picked by pressing them
# stay picked: writing every value on every render would put the preset's `value` back a frame
# later and nothing could be picked at all.
export tag CalendarPreview
	prop values = {}
	prop styleText = ''

	store = CalendarStore.create!

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Calendar store=store style=styleText>
