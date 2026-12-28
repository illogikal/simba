import { ActionGroup, ActionGroupStore } from 'simba/action-group'
import { ActionButton, createActionButtonStore } from 'simba/action-button'
import { t } from '../../i18n/index'

# Spectrum workflow icon names, not text: they are the same in every language.
const ICONS = ['TextBold', 'TextItalic', 'TextUnderline']

# Renders an ActionGroup for the docs from the playground's values (see action-group.docs.ts),
# carried into the tag by one ActionGroupStore.
#
# A group has no content of its own: what it shows is the buttons an app puts in it. These
# three stand in for them, and the first is selected so the compact and quiet looks can be
# judged with a button in each state. Their size follows the group's, the way an app's would,
# and each is marked `item` — which is what lets the group shape and space it, and what hands
# it the group's quiet, emphasized, static, disabled and icon-only.
export tag ActionGroupPreview
	prop values = {}
	prop styleText = ''

	store = ActionGroupStore.create!
	stores = ICONS.map do(icon, index)
		createActionButtonStore({ item: yes, hideLabel: yes, selected: index == 0 })

	get labels
		[
			t("components.action-group.demo.bold")
			t("components.action-group.demo.italic")
			t("components.action-group.demo.underline")
		]

	def render
		# `showLabels` is a control for the demo, not a field of the group's store, so it is
		# taken out before the rest of the values are handed over
		const { showLabels, ...rest } = values
		store.update(rest)
		const names = labels
		for item, index in stores
			item.update({
				icon: ICONS[index]
				label: names[index]
				hideLabel: !showLabels
				size: store.size
			})
		# with overflow on, the demo is held narrow, so there is something to fold
		<self.docs-ActionGroupDemo .docs-ActionGroupDemo--narrow=store.overflow>
			<ActionGroup store=store style=styleText>
				for item, index in stores
					<ActionButton store=item key=ICONS[index]>
