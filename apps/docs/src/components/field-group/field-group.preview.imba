import { FieldGroup, FieldGroupStore } from 'simba/field-group'
import { Checkbox, createCheckboxStore } from 'simba/checkbox'
import { t } from '../../i18n/index'

# Renders a FieldGroup for the docs from the playground's values (see field-group.docs.ts),
# carried into the tag by one FieldGroupStore.
#
# A field group with nothing in it is a label and a line of help, so the preview puts two
# checkboxes in it — the fields are what the layout and the validation are doing something to.
export tag FieldGroupPreview
	prop values = {}
	prop styleText = ''

	store = FieldGroupStore.create!
	emailStore = createCheckboxStore({ checked: yes })
	textStore = createCheckboxStore({})

	def render
		store.update(values)
		emailStore.update({ label: t('components.field-group.demo.email'), disabled: store.disabled })
		textStore.update({ label: t('components.field-group.demo.text'), disabled: store.disabled })
		<self>
			<FieldGroup store=store style=styleText>
				<Checkbox store=emailStore>
				<Checkbox store=textStore>
