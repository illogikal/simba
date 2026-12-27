import { UsedBy } from './used-by'
import { ActionButton } from 'simba/action-button'
import { CloseButton } from 'simba/close-button'
import { t } from '../i18n/index'

# One row for a CSS variable, wherever one is listed: the variables page, the theme page's list,
# and the theme panel's overrides on both pages. They used to be three different shapes showing
# three subsets of the same facts; this is the whole set, in one order, so a row means the same
# thing everywhere:
#
#   preview · name · where it is defined · value · what it inherits from · which components read
#   it · whether it is overridden · the row's own control
#
# Anything the caller leaves out is simply not drawn, so a row stays quiet where there is
# nothing to say.
export tag VariablePreview
	prop kind = 'other'
	prop value = ''
	prop name = ''

	def render
		<self.docs-VarRow-preview.docs-VarRow-preview--{kind}>
			if kind == 'color'
				<span.docs-VarRow-swatch> <span style="background: {value}">
			elif kind == 'size'
				<span.docs-VarRow-bar style="inline-size: min({value}, 100%)">
			elif kind == 'opacity'
				<span.docs-VarRow-swatch> <span style="background: var(--spectrum-gray-900); opacity: {value}">
			elif kind == 'font'
				<span.docs-VarRow-font style=(name.includes('family') ? "font-family: {value}" : "font-weight: {value}")> "Aa"
			elif kind == 'duration'
				<span.docs-VarRow-kind> "⏱"

export tag VariableRow
	prop name = ''
	prop kind = 'other'
	prop value = ''
	# where it is defined (a theme group) or what it applies to (an override's scope)
	prop label = null
	# the var() chain this resolves through, starting with this variable itself
	prop chain = []
	prop badge = null
	prop copied = no
	prop onCopy = null
	prop onRemove = null
	prop onToggle = null
	prop expanded = no
	prop detailId = null

	# written long so the icon names aren't mistaken for page text that should be translated
	# The page-level 'show which components use this' switch. Off by default, so each row keeps
	# its own accordion and stays one line until asked; on, the collapsing is simply turned off and
	# every row shows its chips at once — which is what a reader scanning usage across the whole
	# list wants, and what an accordion per row makes tedious.
	prop showsUsedBy = no

	get toggleIcon
		if expanded then 'ChevronUp' else 'ChevronDown'

	def render
		<self.docs-VarRow-head>
			<VariablePreview kind=kind value=value name=name>
			if onCopy
				<button.docs-VarRow-name type='button' title=t('variables.copyTitle') @click=onCopy(name)>
					copied ? t('variables.copied') : name
			else
				<code.docs-VarRow-name> name
			if label
				<span.docs-VarRow-group> label
			<span.docs-VarRow-value> value
			if chain and chain.length > 1
				<span.docs-VarRow-chain title=t('variables.showChain')>
					for link, at in chain when at > 0
						<span.docs-VarRow-arrow> "→"
						<code> link
			if badge
				<span.docs-VarRow-badge> badge
			if onToggle
				# a disclosure: `controls` makes the ActionButton say expanded or collapsed and point at
				# the details it opens; the row owns the state, so the button doesn't flip its own
				<ActionButton.docs-VarRow-toggle
					quiet=yes
					size='S'
					icon=toggleIcon
					hideLabel=yes
					label=t("variables.details", name: name)
					controls=detailId
					toggles=no
					selected=expanded
					@click=onToggle(name)
				>
			if onRemove
				<CloseButton.docs-VarRow-remove size='S' label=t("themeStudio.remove", name: name) @click=onRemove!>
			# Its own line: `flex-basis` rather than a width, so the row's `gap` is never added to a
			# full-width item, and the styling sits with the rest of the row's in docs.css.
			<div.docs-VarRow-usedBy>
				<UsedBy name=name compact=(not showsUsedBy) collapsible=(not showsUsedBy)>

