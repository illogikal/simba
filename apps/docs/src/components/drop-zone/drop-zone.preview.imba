import { DropZone, DropZoneStore } from 'simba/drop-zone'
import { changedValues } from '../../docs/preview-values'

# Renders a DropZone for the docs from the playground's values (see drop-zone.docs.ts),
# carried into the tag by one DropZoneStore.
#
# Only what the playground actually changed is pushed into the store (`changedValues`), so a
# file really dropped on the zone stays there: writing every value on every render would put
# the playground's `fileCount` back a frame later and the drop would never be seen.
export tag DropZonePreview
	prop values = {}
	prop styleText = ''

	store = DropZoneStore.create!

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<DropZone store=store style=styleText>
