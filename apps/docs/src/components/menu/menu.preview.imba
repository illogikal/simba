import { Menu, MenuDivider, MenuItem, MenuStore } from 'simba/menu'
import { t } from '../../i18n/index'

# Renders a Menu for the docs from the playground's values (see menu.docs.ts), carried into the
# tag by one MenuStore.
#
# The rows are written here rather than coming from the playground, which has no way to edit a
# list of them — a few of each kind a menu can hold: plain rows, a row with a shortcut beside
# it, a row with a line of its own under it, a disabled row and a divider.
export tag MenuPreview
	prop values = {}
	prop styleText = ''

	store = MenuStore.create!

	css self
		display: flex
		justify-content: center

	# A menu usually sits in a popover, which is what gives it its background and its edge. On
	# its own it needs one, or it is a list of rows floating on the page. The card is as wide
	# as the menu rather than a width of its own: Spectrum draws a menu as an inline-block that
	# shrinks to its widest row, which is what lets a popover take its size from the menu
	# inside it — a card with a width of its own would leave the rest of itself empty.
	css .card
		inline-size: fit-content
		background: var(--spectrum-background-layer-2-color)
		border: 1px solid var(--spectrum-gray-300)
		border-radius: var(--spectrum-corner-radius-100)
		padding-block: var(--spectrum-spacing-75)
		box-shadow: 0 1px 4px rgb(0 0 0 / 0.1)

	get picksOne
		values.selection and values.selection != 'none'

	def render
		store.update(values)
		<self>
			<div.card style=styleText>
				<Menu store=store>
					<MenuItem label=t('components.menu.demo.rename') selected=picksOne>
					<MenuItem label=t('components.menu.demo.duplicate') value='copy' detail='⌘D'>
					<MenuItem
						label=t('components.menu.demo.export')
						description=t('components.menu.demo.exportKinds')
					>
					<MenuDivider>
					<MenuItem label=t('components.menu.demo.delete') disabled>
