import { Toolbar, ToolbarStore } from 'simba/toolbar'
import { ActionButton } from 'simba/action-button'
import { Picker } from 'simba/picker'
import { Spacer } from 'simba/spacer'
import { Search } from 'simba/search'
import { Tooltip } from 'simba/tooltip'
import { TextArea } from 'simba/text-area'
import { t } from '../../i18n/index'

# Renders a Toolbar for the docs from the playground's values, carried into the tag by one
# ToolbarStore: three formatting buttons, a picker, then a search pushed to the end, so the
# arrow keys have controls of every kind to move between (and a text field they leave alone).
export tag ToolbarPreview
	prop values = {}
	prop styleText = ''

	store = ToolbarStore.create!
	# what the three buttons have pressed, and the words they press it on: the area under the
	# toolbar shows each change as it is made
	bold = no
	italic = no
	underline = no
	text = null

	def flip name
		self[name] = !self[name]

	get sampleText
		text ?? t("components.toolbar.demo.sample")

	def render
		store.update(values)
		<self.docs-ToolbarDemo>
			<Toolbar store=store style=styleText>
				# each in a tooltip, which is where a shortcut shows; `data-action` is what the
				# Shortcuts preset binds, the same in every language. Each is a toggle: pressed, it
				# stays pressed (`aria-pressed`) and the text below takes the style.
				<Tooltip label=t("components.toolbar.demo.bold")>
					<ActionButton icon='TextBold' label=t("components.toolbar.demo.bold") hideLabel=yes quiet=yes data-action='bold' selected=bold @click=flip('bold')>
				<Tooltip label=t("components.toolbar.demo.italic")>
					<ActionButton icon='TextItalic' label=t("components.toolbar.demo.italic") hideLabel=yes quiet=yes data-action='italic' selected=italic @click=flip('italic')>
				<Tooltip label=t("components.toolbar.demo.underline")>
					<ActionButton icon='TextUnderline' label=t("components.toolbar.demo.underline") hideLabel=yes quiet=yes data-action='underline' selected=underline @click=flip('underline')>
				<Picker
					label=t("components.toolbar.demo.style") sideLabel=yes
					options="body={t('components.toolbar.demo.body')}\nheading={t('components.toolbar.demo.heading')}\n"
					value='body'
				>
				<Spacer>
				<Search ariaLabel=t("components.toolbar.demo.find") placeholder=t("components.toolbar.demo.find")>
			<TextArea.docs-ToolbarDemo-text
				.is-bold=bold
				.is-italic=italic
				.is-underline=underline
				label=t("components.toolbar.demo.text")
				value=sampleText
				rows=3
				fullWidth=yes
				@input=(text = e.detail.value)
			>

global css .docs-ToolbarDemo
	display: block
	inline-size: 100%
	max-inline-size: 680px

global css .docs-ToolbarDemo-text
	display: block
	margin-block-start: var(--spectrum-spacing-300)

global css .docs-ToolbarDemo-text.is-bold textarea
	font-weight: var(--spectrum-bold-font-weight)

global css .docs-ToolbarDemo-text.is-italic textarea
	font-style: italic

global css .docs-ToolbarDemo-text.is-underline textarea
	text-decoration: underline
