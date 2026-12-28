import { ActionBar, ActionBarStore } from 'simba/action-bar'
import { ActionGroup, createActionGroupStore } from 'simba/action-group'
import { ActionButton, createActionButtonStore } from 'simba/action-button'
import { t } from '../../i18n/index'

# Spectrum workflow icon names, not text: they are the same in every language.
const ICONS = ['Edit', 'Copy', 'Delete']

# Renders an ActionBar for the docs from the playground's values (see action-bar.docs.ts),
# carried into the tag by one ActionBarStore.
#
# What a bar offers is its children: here an action group of three things to do with what is
# selected, which is how an app would fill it. Closing the bar reopens it after a moment, so
# the close button can be tried without the preset having to be picked again.
export tag ActionBarPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ActionBarStore.create!
	# the bar's actions fold into a More menu when the bar is too narrow for them
	group = createActionGroupStore({ quiet: yes, overflow: yes })
	stores = ICONS.map do createActionButtonStore({ item: yes, hideLabel: yes })

	get labels
		[
			t("components.action-bar.demo.edit")
			t("components.action-bar.demo.copy")
			t("components.action-bar.demo.delete")
		]

	# the bar closes itself when its close button is pressed; telling the playground keeps the
	# `open` control, the URL and the code window with it
	def closed
		change('open', no) if change

	#applied = ''

	def render
		# only when the playground changes, or closing the bar would be undone by the next
		# render putting the playground's `open` back
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update(values)
		group.update({ label: store.label })
		const names = labels
		for item, index in stores
			# an emphasized bar is a color of its own, so its buttons are static white: the
			# theme's own content color would be unreadable on it
			item.update({
				icon: ICONS[index]
				label: names[index]
				static: store.emphasized ? 'white' : 'none'
			})
		<self.docs-ActionBarDemo>
			<ActionBar store=store style=styleText @close=closed>
				<ActionGroup store=group>
					for item, index in stores
						<ActionButton store=item key=ICONS[index]>
