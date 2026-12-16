import { ActionMenu, ActionMenuItem, ActionMenuStore } from 'simba/action-menu'
import { t } from '../../i18n/index'

# Renders an ActionMenu for the docs from the playground's values (see action-menu.docs.ts),
# carried into the tag by one ActionMenuStore.
#
# A menu has no rows of its own: they are its children. These four stand in for an app's — one
# of them a setting with a tick, one of them unavailable.
export tag ActionMenuPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ActionMenuStore.create!

	# the values as they were last pushed into the store: pushing them on every render would
	# shut the menu the moment it opened, because `open` is a value of the playground's too
	#applied = ''

	# what was picked last, so the page shows that picking a row does something
	picked = ''

	def onselect e
		picked = e.detail.label
		imba.commit!

	# the menu can be opened and shut without the playground, so the playground follows it
	def opened e
		change('open', e.detail) if change

	def render
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update(values)
		<self.isn-ActionMenuDemo>
			<ActionMenu store=store style=styleText @select=onselect @open=opened>
				<ActionMenuItem label=t("components.action-menu.demo.rename")>
				<ActionMenuItem label=t("components.action-menu.demo.duplicate") value='copy'>
				<ActionMenuItem label=t("components.action-menu.demo.rulers") selected>
				<ActionMenuItem label=t("components.action-menu.demo.delete") disabled>
			if picked
				<span.isn-ActionMenuDemo-picked> picked
