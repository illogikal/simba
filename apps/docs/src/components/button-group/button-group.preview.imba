import { Button } from 'simba/button'
import { ButtonGroup, ButtonGroupStore } from 'simba/button-group'
import { t } from '../../i18n/index'

# Renders a ButtonGroup for the docs from the playground's values (see button-group.docs.ts),
# carried into the tag by one ButtonGroupStore.
#
# A group has no buttons of its own: they are its children. These two are the pair a dialog
# ends with, which is what most button groups are.
export tag ButtonGroupPreview
	prop values = {}
	prop styleText = ''

	store = ButtonGroupStore.create!

	def render
		store.update(values)
		<self.docs-ButtonGroupDemo>
			<ButtonGroup store=store style=styleText>
				<Button variant='accent' label=t("components.button-group.demo.save")>
				<Button treatment='outline' label=t("components.button-group.demo.cancel")>
