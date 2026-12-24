import { FontField, FontFieldStore } from 'simba/font-field'
import { changedValues } from '../../docs/preview-values'

# Renders a FontField for the docs from the playground's values (see font-field.docs.ts), carried
# into the tag by one FontFieldStore.
#
# Only what the playground actually changed is pushed into the store (`changedValues`), as on the
# color and spacing fields: writing every value on every render puts the playground's own back a
# frame later, so a font typed into a row would never be seen, the list would shut the moment it
# opened, and `resolved` — which the tag writes, because only the tag has an element to resolve
# against — would be wiped on the next render.
export tag FontFieldPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = FontFieldStore.create!

	#applied = {}

	# The rows and the list both write to the store, which the playground cannot see by itself, so
	# what they settle on is handed back to it. Which part moved comes with the event, because
	# five rows write to five different props.
	def settled e
		return unless change
		const facet = e.detail and e.detail.facet
		return unless facet
		const value = e.detail.value
		return if value == null
		const prop = facet == 'size' ? 'fontSize' : (facet == 'style' ? 'fontStyle' : facet)
		#applied = { ...#applied, [prop]: value }
		change(prop, value)

	def opened e
		return unless change
		const facet = (e.detail and e.detail.facet) or 'none'
		#applied = { ...#applied, openFacet: facet }
		change('openFacet', facet)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<FontField store=store style=styleText @change=settled @open=opened>
