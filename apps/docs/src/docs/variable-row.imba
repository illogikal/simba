import { UsedBy } from './used-by'
import { Icon } from 'simba/icon'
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
		<self.isn-VarRow-preview.isn-VarRow-preview--{kind}>
			if kind == 'color'
				<span.isn-VarRow-swatch> <span style="background: {value}">
			elif kind == 'size'
				<span.isn-VarRow-bar style="inline-size: min({value}, 100%)">
			elif kind == 'opacity'
				<span.isn-VarRow-swatch> <span style="background: var(--spectrum-gray-900); opacity: {value}">
			elif kind == 'font'
				<span.isn-VarRow-font style=(name.includes('family') ? "font-family: {value}" : "font-weight: {value}")> "Aa"
			elif kind == 'duration'
				<span.isn-VarRow-kind> "⏱"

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
	get toggleIcon
		if expanded then 'ChevronUp' else 'ChevronDown'

	def render
		<self.isn-VarRow-head>
			<VariablePreview kind=kind value=value name=name>
			if onCopy
				<button.isn-VarRow-name type='button' title=t('variables.copyTitle') @click=onCopy(name)>
					copied ? t('variables.copied') : name
			else
				<code.isn-VarRow-name> name
			if label
				<span.isn-VarRow-group> label
			<span.isn-VarRow-value> value
			if chain and chain.length > 1
				<span.isn-VarRow-chain title=t('variables.showChain')>
					for link, at in chain when at > 0
						<span.isn-VarRow-arrow> "→"
						<code> link
			<UsedBy name=name compact>
			if badge
				<span.isn-VarRow-badge> badge
			if onToggle
				<button.isn-VarRow-toggle
					type='button'
					aria-expanded=(expanded ? 'true' : 'false')
					aria-controls=detailId
					aria-label=t("variables.details", name: name)
					@click=onToggle(name)
				> <Icon name=toggleIcon size='S'>
			if onRemove
				<button.isn-VarRow-remove
					type='button'
					aria-label=t("themeStudio.remove", name: name)
					@click=onRemove!
				> <Icon name='Close' size='S'>
