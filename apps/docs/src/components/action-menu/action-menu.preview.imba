import { ActionMenu, ActionMenuItem, ActionMenuStore } from 'simba/action-menu'
import { t } from '../../i18n/index'

# Renders an ActionMenu for the docs from the playground's values (see action-menu.docs.ts),
# carried into the tag by one ActionMenuStore.
#
# A menu has no rows of its own: they are its children. These six stand in for an app's — two
# actions, two rows of one choice, a setting that toggles, and one unavailable.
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

	# Which sort row is ticked, and whether the rulers setting is on. An action menu's rows
	# belong to the page, not to the menu: the menu says which row was picked and leaves what
	# that means alone, so moving a tick is the page's job — these two values and the two lines
	# in `onselect` below are the whole of it. (A list that owns its own selection is a <Menu>
	# with `selection='single'` or `'multiple'`; an action menu is a list of things to do.)
	sort = 'name'
	rulers = yes

	def onselect e
		const value = e.detail.value
		picked = e.detail.label
		# one of the two sort rows: the tick moves to it
		if value == 'name' or value == 'date'
			sort = value
		# a setting: its own tick goes on and off
		elif value == 'rulers'
			rulers = !rulers
		imba.commit!

	# the menu can be opened and shut without the playground, so the playground follows it
	def opened e
		change('open', e.detail) if change

	def render
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update(values)
		<self.docs-ActionMenuDemo>
			<ActionMenu store=store style=styleText @select=onselect @open=opened>
				<ActionMenuItem label=t("components.action-menu.demo.rename")>
				<ActionMenuItem label=t("components.action-menu.demo.duplicate") value='copy'>
				<ActionMenuItem label=t("components.action-menu.demo.sortName") value='name' selected=(sort == 'name')>
				<ActionMenuItem label=t("components.action-menu.demo.sortDate") value='date' selected=(sort == 'date')>
				<ActionMenuItem label=t("components.action-menu.demo.rulers") value='rulers' checkable selected=rulers>
				<ActionMenuItem label=t("components.action-menu.demo.delete") disabled>
			if picked
				<span.docs-ActionMenuDemo-picked> picked
