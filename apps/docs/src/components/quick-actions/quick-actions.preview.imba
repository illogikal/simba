import { QuickActions, QuickActionsStore } from 'simba/quick-actions'
import { ActionButton, createActionButtonStore } from 'simba/action-button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Spectrum workflow icon names, kept out of the markup: see `update` below.
const EDIT_ICON = 'Edit'
const DELETE_ICON = 'Delete'

# Renders a QuickActions bar for the docs from the playground's values (see
# quick-actions.docs.ts), carried into the tag by one QuickActionsStore.
#
# The bar floats over the thing that holds it and shows while the pointer is over that thing,
# so the demo gives it one: a panel standing in for a card or a picture. Hover it — or tab into
# it — and the bar appears.
export tag QuickActionsPreview
	prop values = {}
	prop styleText = ''

	store = QuickActionsStore.create!

	#applied = {}
	# The icons are named rather than written here: a workflow icon's name is not page text, and
	# the test that keeps page text out of the code cannot tell the two apart.
	editStore = createActionButtonStore({ hideLabel: yes, treatment: 'quiet' })
	deleteStore = createActionButtonStore({ hideLabel: yes, treatment: 'quiet' })

	def render
		# Only what the playground actually changed is pushed into the store. Writing all of
		# the values on every render would put `open` back to what the panel says a frame after
		# a hover set it, and the bar would never appear (COMPONENT_NOTES.md, batch 12).
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		editStore.update({ icon: EDIT_ICON, label: t('components.quick-actions.demo.edit') })
		deleteStore.update({ icon: DELETE_ICON, label: t('components.quick-actions.demo.delete') })
		<self.docs-QuickActionsDemo>
			<div.docs-QuickActionsDemo-thing tabIndex='0'>
				<span.docs-QuickActionsDemo-words> t('components.quick-actions.demo.hover')
				<QuickActions store=store style=styleText>
					<ActionButton store=editStore>
					<ActionButton store=deleteStore>

global css .docs-QuickActionsDemo
	display: flex
	justify-content: center
	padding: var(--spectrum-spacing-300)

global css .docs-QuickActionsDemo-thing
	position: relative
	display: flex
	align-items: center
	justify-content: center
	inline-size: 260px
	block-size: 150px
	border-radius: var(--spectrum-corner-radius-100)
	background: linear-gradient(135deg, var(--spectrum-gray-200), var(--spectrum-gray-300))

global css .docs-QuickActionsDemo-words
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-content-color-default)
