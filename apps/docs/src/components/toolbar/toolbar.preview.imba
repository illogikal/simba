import { Toolbar, ToolbarStore } from 'simba/toolbar'
import { ActionButton } from 'simba/action-button'
import { Picker } from 'simba/picker'
import { Spacer } from 'simba/spacer'
import { Search } from 'simba/search'
import { t } from '../../i18n/index'

# Renders a Toolbar for the docs from the playground's values, carried into the tag by one
# ToolbarStore: three formatting buttons, a picker, then a search pushed to the end, so the
# arrow keys have controls of every kind to move between (and a text field they leave alone).
export tag ToolbarPreview
	prop values = {}
	prop styleText = ''

	store = ToolbarStore.create!

	def render
		store.update(values)
		<self.docs-ToolbarDemo>
			<Toolbar store=store style=styleText>
				<ActionButton icon='TextBold' label=t("components.toolbar.demo.bold") hideLabel=yes quiet=yes size='S'>
				<ActionButton icon='TextItalic' label=t("components.toolbar.demo.italic") hideLabel=yes quiet=yes size='S'>
				<ActionButton icon='TextUnderline' label=t("components.toolbar.demo.underline") hideLabel=yes quiet=yes size='S'>
				<Picker
					label=t("components.toolbar.demo.style") sideLabel=yes size='S'
					options="body={t('components.toolbar.demo.body')}\nheading={t('components.toolbar.demo.heading')}\n"
					value='body'
				>
				<Spacer>
				<Search size='S' ariaLabel=t("components.toolbar.demo.find") placeholder=t("components.toolbar.demo.find")>

global css .docs-ToolbarDemo
	display: block
	inline-size: 100%
	max-inline-size: 680px
