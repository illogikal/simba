import { FieldLabel, FieldLabelStore } from 'simba/field-label'

# Renders a FieldLabel for the docs from the playground's values (see field-label.docs.ts),
# carried into the tag by one FieldLabelStore.
export tag FieldLabelPreview
	prop values = {}
	prop styleText = ''

	store = FieldLabelStore.create!

	def render
		store.update(values)
		<self>
			<FieldLabel store=store style=styleText>
