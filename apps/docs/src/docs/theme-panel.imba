import { reactive } from 'simba/store-tag'
import { themeOverrides } from './theme-overrides.store'
import { exportCss, exportImba, OVERRIDE_SCOPES } from './theme-overrides'
import { CodeBlock } from './code-block'
import { VariableRow } from './variable-row'
import { kindOf, referenceOf } from './css-vars'
import { Button } from 'simba/button'
import { ColorField } from 'simba/color-field'
import { resolve, variableNameIn } from 'simba/css-vars'
import { parseColor } from 'simba/color'
import { Icon } from 'simba/icon'
import { t } from '../i18n/index'

# The theme panel: give Spectrum variables new values, see them on the page as you go, and
# take the set away as one file.
export tag ThemePanel
	prop studio = null
	prop names = []
	# What the panel draws besides the form. The theme page turns both off: it shows one merged
	# list of its own, and keeps the export in a bar that stays put across its tabs. The colors
	# page leaves them on and gets the panel it has always had.
	prop showList = yes
	prop showExport = yes
	# Whether the panel draws its own card. The theme page now puts the form inside a card of its
	# own, with the variable list under it, and a card inside a card is two borders around one job.
	# The colors page keeps the frame, which is the only thing holding its panel apart from the
	# picker above it.
	prop framed = yes
	copied = no
	# The overrides are read straight from the singleton, with no `theme` field of our own:
	# this module imports `theme` from simba/theme, and inside a method that import shadows a
	# field of the same name — the calls went to the wrong store, silently.
	draftName = ''
	draftValue = ''
	draftScope = 'all'
	format = 'imba'
	#timer = null

	# Whether the variable being given a new value is a color one. Decided by what it comes
	# out as on the page rather than by its name: a theme is mostly colors, but it carries
	# sizes and durations too, and those want a plain box to type into.
	get draftIsColor
		const name = draftName.trim!
		# A reference counts, for the same reason it does in the mods panel: the field keeps it
		# as written, so judging by the text would swap the field away as soon as one is typed.
		return yes if variableNameIn(draftValue)
		return !!parseColor(draftValue, 'hsv') unless name.startsWith('--')
		!!parseColor(resolve(self, name) or draftValue, 'hsv')

	def mount
		draftValue = studio ? studio.formatted : '#3b63fb'
		# `list` is read-only on an input element, so Imba can't set it as a property
		$variable.setAttribute('list', 'docs-theme-vars')

	# A value still waiting to be written through goes with the panel, rather than landing a
	# moment after it has closed.
	def unmount
		globalThis.clearTimeout(#timer)

	# the scope names are looked up by name, not built from it, so every t() key stays greppable
	def scopeLabel scope
		if scope == 'light' then t('themeStudio.scopes.light') elif scope == 'dark' then t('themeStudio.scopes.dark') else t('themeStudio.scopes.all')

	def copy
		try
			await globalThis.navigator.clipboard.writeText(fileText)
			copied = yes
		catch
			copied = no
		globalThis.clearTimeout(#timer)
		#timer = globalThis.setTimeout((do
			copied = no
			imba.commit!
		), 1500)
		imba.commit!

	get fileStem
		(themeOverrides.name or 'theme').toLowerCase!.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') or 'theme'

	get fileName
		format == 'imba' ? "{fileStem}.styles.imba" : "{fileStem}.css"

	# What the theme knows about itself, written into the file's comment. Read back on import, so
	# a theme that leaves and comes home keeps the day it was made.
	get fileMeta
		{
			name: themeOverrides.name
			createdAt: themeOverrides.active ? themeOverrides.active.createdAt : 0
			updatedAt: themeOverrides.active ? themeOverrides.active.updatedAt : 0
			count: themeOverrides.count
		}

	get fileText
		format == 'imba' ? exportImba(themeOverrides.list, new Date, fileStem, fileMeta) : exportCss(themeOverrides.list, new Date, fileMeta)

	def add
		themeOverrides.set(draftName.trim!, draftValue, draftScope)
		draftName = ''

	# The handlers above write `self.draft…`: a bare `draft… = e.target.value` inside a handler
	# declares a local in that scope instead of touching the field, and the field never changes.

	# Saves the file the same way a person would: a link they click, revoked straight after.
	def download
		const blob = new Blob([fileText], type: 'text/plain')
		const url = globalThis.URL.createObjectURL(blob)
		const link = globalThis.document.createElement('a')
		link.href = url
		link.download = fileName
		link.click!
		globalThis.URL.revokeObjectURL(url)

	def render
		<self.docs-Theme .docs-Panel-card=framed aria-label=t('themeStudio.title')>
			<h2.docs-H2> t("themeStudio.title")
			<p.docs-Help> t("themeStudio.help")

			<div.docs-Theme-form>
				<label.docs-Field.docs-Theme-variable>
					<span.docs-Field-label> t("themeStudio.variable")
					# A plain box with the browser's own completion, not a ComboBox: a variable name
					# is typed far more often than it is picked from 3,500, and the box takes a
					# half-remembered fragment without the list opening over the form each time.
					#
					# The `list` is attached in `mount`, not here: it is read-only as a DOM
					# property, so Imba cannot assign it and the attribute has to be set by hand.
					<input$variable.docs-Input
						placeholder='--spectrum-accent-color-900'
						value=draftName
						@input=(self.draftName = e.target.value)
						@keydown.enter=add!
					>
				<datalist id='docs-theme-vars'>
					for name in names
						<option value=name>
				<label.docs-Field>
					<span.docs-Field-label> t("themeStudio.value")
					# Overriding a color with another of the theme's own variables is the common case, so
					# the field keeps `var(--spectrum-blue-900)` as written. A size or a duration gets the
					# plain box it has always had.
					if draftIsColor
						<ColorField value=draftValue variables=yes @change=(self.draftValue = e.detail.value)>
					else
						<input.docs-Input value=draftValue @input=(self.draftValue = e.target.value) @keydown.enter=add!>
				<label.docs-Field>
					<span.docs-Field-label> t("themeStudio.scope")
					<select.docs-Select value=draftScope @change=(self.draftScope = e.target.value)>
						for scope in OVERRIDE_SCOPES
							<option value=scope> t("themeStudio.scopes.{scope}")
				<div.docs-Theme-formActions>
					# only where there is a color to take: the theme page has no color picker
					if studio
						<Button variant='secondary' treatment='outline' @click=(self.draftValue = studio.formatted)> t("themeStudio.useCurrent")
					<Button icon='Add' disabled=(not draftName.trim!) @click=add!> t("themeStudio.add")

			if showList and themeOverrides.count
				<ul.docs-VarList>
					for item, index in themeOverrides.list
						const referenced = referenceOf(item.value)
						<li.docs-VarRow.is-overridden key="{item.scope}-{item.name}">
							<VariableRow
								name=item.name
								kind=kindOf(item.name, item.value)
								value=item.value
								label=scopeLabel(item.scope)
								chain=(referenced ? [item.name, referenced] : [])
								onRemove=(do themeOverrides.removeAt(index))
							>
			elif showList
				<p.docs-Help> t("themeStudio.empty")

			if showExport
				<div.docs-Theme-export>
					<label.docs-Field>
						<span.docs-Field-label> t("themeStudio.name")
						<input.docs-Input value=themeOverrides.name @change=themeOverrides.rename(e.target.value)>
					<div.docs-Segmented role='group' aria-label=t('themeStudio.format')>
						for f in ['imba', 'css']
							<button.docs-Segmented-item
								type='button'
								aria-pressed=(format == f ? 'true' : 'false')
								.is-selected=(format == f)
								@click=(self.format = f)
							> f == 'imba' ? t('themeStudio.formatImba') : t('themeStudio.formatCss')
					<div.docs-Theme-exportActions>
						<Button icon='Download' disabled=(not themeOverrides.count) @click=download!> t("themeStudio.download")
						<Button variant='secondary' treatment='outline' icon='Copy' disabled=(not themeOverrides.count) @click=copy>
							copied ? t('colorStudio.copied') : t('colorStudio.copy')
						<Button variant='danger' treatment='outline' icon='Delete' disabled=(not themeOverrides.count) @click=themeOverrides.clear!> t("themeStudio.clear")
			if showExport and themeOverrides.count
				# no `language`: the file name says which it is
				<CodeBlock title=fileName code=fileText>

# The render reads `themeOverrides` throughout; `reactive` redraws the panel when they change.
reactive(ThemePanel)
