import { reactive } from 'simba/store-tag'
import tinycolor from 'tinycolor2'
import { themeOverrides } from '../theme-overrides.store'
import { ThemePanel } from '../theme-panel'
import { OVERRIDE_SCOPES } from '../theme-overrides'
import { collectVariables, filterVariables, GROUPS, kindOf, KINDS, referenceChain, referenceOf } from '../css-vars'
import { contrastLevel, contrastRatio } from '../theme-insight'
import { componentsUsing } from '../component-usage'
import { VariableRow } from '../variable-row'
import { AlertDialog } from 'simba/alert-dialog'
import { ColorField } from 'simba/color-field'
import { Button } from 'simba/button'
import { Icon } from 'simba/icon'
import { Tab, Tabs } from 'simba/tabs'
import { TextPanel } from '../text-panel'
import { exportCss, exportImba } from '../theme-overrides'
import { ProgressCircle } from 'simba/progress-circle'
import { t } from '../../i18n/index'

const PAGE_SIZE = 40

# the labels are looked up by name, not built from it, so every t() key stays greppable
export def schemeLabel scheme
	scheme == 'dark' ? t('themePage.scheme.dark') : t('themePage.scheme.light')

# A page's worth of components in one color scheme, laid out the way an app would use them,
# so a theme can be judged on something that looks like a screen rather than on swatches.
tag ThemeSamples
	prop scheme = 'light'

	def render
		<self.docs-ThemeSample.spectrum.spectrum--{scheme}.spectrum--medium>
			<div.docs-ThemeSample-head>
				<h3.docs-H4> schemeLabel(scheme)
			<div.docs-ThemeSample-toolbar>
				# icon-only buttons name themselves with label + hideLabel; aria-label would land
				# on the wrapper, not on the real button inside
				<Button size='S' icon='Edit' label=t('themePage.sample.edit') hideLabel>
				<Button size='S' variant='secondary' treatment='outline' icon='Copy' label=t('themePage.sample.copy') hideLabel>
				<Button size='S' variant='danger' treatment='outline' icon='Delete' label=t('themePage.sample.delete') hideLabel>
				<ProgressCircle size='S' label=t('themePage.sample.working')>
			<div.docs-ThemeSample-card>
				<h4.docs-ThemeSample-title> t("themePage.sample.title")
				<p.docs-ThemeSample-text> t("themePage.sample.text")
				<label.docs-Field>
					<span.docs-Field-label> t("themePage.sample.field")
					<input.docs-Input value=t('themePage.sample.fieldValue') readonly>
				<div.docs-ThemeSample-actions>
					<Button size='M'> t("themePage.sample.save")
					<Button size='M' variant='secondary' treatment='outline'> t("themePage.sample.cancel")
			<div.docs-ThemeSample-row>
				<Button size='M' variant='primary'> t("themePage.sample.primary")
				<Button size='M' variant='success' icon='Checkmark'> t("themePage.sample.done")
				<Button size='M' variant='warning'> t("themePage.sample.careful")
				<Icon name='Star' size='M' label=t('themePage.sample.star')>
				<ProgressCircle size='M' value=66 label=t('themePage.sample.progress')>

# The whole theme in one place: the panel from the color studio, what it looks like in both
# color schemes at once, and every variable the page declares — with what it is built from,
# which components it reaches, and whether the color can be read.
export tag ThemePage
	vars = []
	rawByName = new Map
	groupMaps = new Map
	search = ''
	group = 'all'
	kinds = []
	onlyOverridden = no
	shown = PAGE_SIZE
	draggingFile = no
	importMessage = null
	expanded = null

	def mount
		# 700px rather than the 480px most of this site breaks at: a strip of four tabs plus the
		# bar's buttons runs out of room well before a phone's width, and the picker Spectrum
		# swaps in is the better control from the moment the strip would wrap.
		if globalThis.matchMedia
			#media = globalThis.matchMedia('(max-width: 700px)')
			narrow = #media.matches
			#media.addEventListener('change', onWidth)
		# after the first paint: the stylesheets are all there and the page is already on screen
		globalThis.requestAnimationFrame do
			read!
			imba.commit!

	def unmount
		#media..removeEventListener('change', onWidth)

	def onWidth e
		narrow = e.matches
		imba.commit!

	# Switching theme throws the undo history away, so it asks first — but only when there is a
	# history to lose. A confirm that appears when nothing is at stake teaches people to dismiss
	# confirms without reading them.
	def askSwitch id
		return if id == themeOverrides.activeId
		if themeOverrides.entries.length
			pendingTheme = id
		else
			themeOverrides.select(id)

	def confirmSwitch
		themeOverrides.select(pendingTheme) if pendingTheme
		pendingTheme = null

	get pendingThemeName
		const found = pendingTheme and themeOverrides.themes.find(do $1.id == pendingTheme)
		found ? found.name : ''

	get fileStem
		(themeOverrides.name or 'theme').toLowerCase!.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') or 'theme'

	get fileMeta
		{
			name: themeOverrides.name
			createdAt: themeOverrides.active ? themeOverrides.active.createdAt : 0
			updatedAt: themeOverrides.active ? themeOverrides.active.updatedAt : 0
			count: themeOverrides.count
		}

	get fileText
		format == 'imba' ? exportImba(themeOverrides.list, new Date, fileStem, fileMeta) : exportCss(themeOverrides.list, new Date, fileMeta)

	get fileName
		format == 'imba' ? "{fileStem}.styles.imba" : "{fileStem}.css"

	def download
		const blob = new Blob([fileText], type: 'text/plain')
		const url = globalThis.URL.createObjectURL(blob)
		const link = globalThis.document.createElement('a')
		link.href = url
		link.download = fileName
		link.click!
		globalThis.URL.revokeObjectURL(url)

	def copy
		try
			await globalThis.navigator.clipboard.writeText(fileText)
			copied = yes
			#copyTimer = globalThis.setTimeout(&, 1600) do
				copied = no
				imba.commit!
		catch
			copied = no
		imba.commit!

	# Every variable the page found, for the form's suggestions.
	get variableNames
		const out = []
		for item in vars
			out.push(item.name) if out.indexOf(item.name) < 0
		out

	# One history row in words. The entry holds what happened, not a sentence, so the sentence can
	# be built in the reader's language rather than in whatever language it was recorded in.
	def historyLabel entry
		const short = String(entry.name or '').replace(/^--spectrum-/, '')
		if entry.kind == 'clear'
			t('themePage.historyCleared', count: entry.count)
		elif entry.kind == 'load'
			t('themePage.historyLoaded', count: entry.count)
		elif entry.kind == 'remove'
			t('themePage.historyRemoved', name: short)
		else
			t('themePage.historySet', name: short, value: entry.value)

	# "25 Dec, 18:42" in the reader's own locale, or nothing for a time that was never recorded.
	def when ms
		return '' unless ms
		new Date(ms).toLocaleString(undefined, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit')

	def read
		const sheets = globalThis.document.styleSheets
		const collected = collectVariables(sheets)
		# global values, then one map per group over the top of them: the same name has a
		# different value in light and in dark, and resolving without the group would show one
		# scheme's color for both.
		const global = new Map
		for item in collected when item.group == 'global'
			global.set(item.name, item.raw) unless global.has(item.name)
		const byGroup = new Map
		for item in collected when item.group != 'global'
			byGroup.set(item.group, new Map(global)) unless byGroup.has(item.group)
			byGroup.get(item.group).set(item.name, item.raw)
		rawByName = global
		groupMaps = byGroup
		const out = []
		for item in collected
			const resolved = resolveIn(item.name, item.group)
			out.push(name: item.name, group: item.group, raw: item.raw, resolved: resolved, kind: kindOf(item.name, resolved))
		vars = out

	# the values as they stand in one group, with the global ones underneath
	def mapFor group
		groupMaps.get(group) or rawByName

	# What a variable comes out as with no overrides. Read from the stylesheets rather than from
	# the page, because the page already shows the overrides and the point here is to say what
	# the default was.
	#
	# A plain alias is followed with referenceChain; a value that only contains a reference —
	# Spectrum writes colors as `rgb(var(--spectrum-blue-800-rgb))` — is expanded in place, or
	# the row would show an expression where a color belongs and the contrast reading would
	# have nothing to measure.
	def resolveIn name, group = 'global'
		const resolved = through(name, mapFor(group))
		# a global variable can point at a color that only the schemes declare
		# (--spectrum-focus-indicator-color: var(--spectrum-blue-800)); show what it comes out
		# as in the light scheme rather than leaving a var() on screen
		if resolved.indexOf('var(--') >= 0 and group == 'global'
			const inLight = through(name, mapFor('light'))
			return inLight unless inLight.indexOf('var(--') >= 0
		resolved

	def through name, raw
		const chain = referenceChain(name, raw)
		const last = raw.get(chain[chain.length - 1])
		expand(last or raw.get(name) or '', raw)

	def expand value, raw, depth = 6
		let out = value
		let left = depth
		while left > 0 and out.indexOf('var(--') >= 0
			left -= 1
			out = out.replace(/var\(\s*(--[\w-]+)\s*(?:,([^()]*))?\)/g) do(whole, name, fallback)
				raw.get(name) or (fallback ? fallback.trim! : whole)
		out

	get filtered
		filterVariables(vars, search: search, kinds: kinds, group: group, onlyReferences: no, onlyRoots: onlyRoots, usedBy: usedBy).filter do(item)
			not onlyOverridden or themeOverrides.scopesFor(item.name).length

	# The two new narrowings, and the page-level switch for the component badges.
	onlyRoots = no
	usedBy = ''
	showsUsedBy = no

	def setOnlyRoots on
		onlyRoots = on
		self.shown = PAGE_SIZE

	def setUsedBy id
		usedBy = id
		self.shown = PAGE_SIZE

	# Every component that some variable in this list reaches, for the filter to offer. Built from
	# the variables rather than from the component registry, so the filter only ever names a
	# component it can actually find something for.
	get componentIds
		const seen = new Set
		for item in vars
			for id in componentsUsing(item.name)
				seen.add(id)
		Array.from(seen).sort!

	# The value each row held when its edit began, so the one step committed at the end knows what
	# to undo back to. Keyed by variable and scope, because the same variable can be open for
	# editing in two scopes at once. Not in the store: it is about a field that is being typed in,
	# which lives and dies with the page.
	#
	# A plain object rather than a Map, so it is part of the tag's own state and nothing has to
	# remember to clear it.
	#edits = {}
	#liveTimer = null

	def keyFor item
		"{item.name}|{item.scope}"

	# What a field being edited currently reads, or nothing when it is not being edited. The field
	# shows this rather than the store's value: writing through on every keystroke re-renders the
	# row, and a value bound to the store would be put back to the last *valid* thing on every
	# character — so typing `#0a7f3d` got as far as `#` and then fought the cursor for the rest.
	def typedText item
		const key = keyFor(item)
		Object.hasOwn(#edits, key) ? #edits[key].text : null

	def shownValue item
		const typed = typedText(item)
		typed == null ? item.value : typed

	# Every keystroke: keep what was typed, and write it through a beat later.
	#
	# The beat is the point. Writing inside the keystroke changes the store, the page redraws
	# because it reads that store and is `reactive`, the row re-renders, and the field's `value`
	# is re-applied from the store — which put the caret back and swallowed every character after
	# the first, so typing `#0a7f3d` into a colour field got as far as `#`. Writing after a short
	# idle lets the field
	# hold the caret while it is being typed in, and the page still repaints as you type.
	def liveTyped item, value
		const key = keyFor(item)
		#edits[key] = { before: item.value, text: value } unless Object.hasOwn(#edits, key)
		#edits[key].text = value
		clearTimeout(#liveTimer) if #liveTimer
		#liveTimer = setTimeout(&, 140) do
			#liveTimer = null
			themeOverrides.editLive(item.name, #edits[key] ? #edits[key].text : value, item.scope)

	# A colour field settling. It is not wired per keystroke, and cannot sensibly be: the field
	# re-reads its text from `value` on every render, the page re-renders on every store change,
	# so writing inside the keystroke puts the caret back and eats the next character — typing
	# `#0a7f3d` reached `#` and stopped. Its `change` fires when the field has settled, which is
	# also the only point at which half a colour has become a colour. The plain box beside it, for
	# sizes and durations, has no such loop and does update on every keystroke.
	def colorSettled item, e
		const detail = e and e.detail
		return unless detail and typeof detail.value == 'string'
		const before = item.value
		return if detail.value == before
		themeOverrides.editLive(item.name, detail.value, item.scope)
		themeOverrides.commitEdit(item.name, item.scope, before)

	def liveFrom item, e
		const detail = e and e.detail
		return unless detail and typeof detail.value == 'string'
		liveTyped(item, detail.value)

	# The edit has finished: one undo step, holding the last valid value typed.
	def settle item
		const key = keyFor(item)
		return unless Object.hasOwn(#edits, key)
		# whatever is still waiting on the timer goes in now, so the step about to be recorded
		# holds the last thing typed rather than the last thing the timer happened to catch
		clearTimeout(#liveTimer) if #liveTimer
		#liveTimer = null
		themeOverrides.editLive(item.name, #edits[key].text, item.scope)
		const before = #edits[key].before
		delete #edits[key]
		themeOverrides.commitEdit(item.name, item.scope, before)
		imba.commit!

	# Renaming: the value and scope stay where they are, the variable changes.
	# `list` cannot be assigned as a property, and these inputs come from a loop so none of them
	# can carry a `$ref`. Attaching it after each render is how the props form does the same job.
	def rendered
		for field in querySelectorAll('.docs-ChangedRow-name input')
			field.setAttribute('list', 'docs-changed-vars') unless field.getAttribute('list')

	def renameTyped item, value
		const name = String(value or '').trim()
		return if not name or name == item.name
		themeOverrides.renameOverride(item.name, name, item.scope)

	# Moving scope writes over anything already set in the scope being moved to, so that case asks
	# first. A move onto an empty scope loses nothing and goes straight through.
	def askScope item, to
		return if to == item.scope
		if themeOverrides.clashesAt(item.name, to)
			pendingScope = { name: item.name, from: item.scope, to: to }
		else
			themeOverrides.moveScope(item.name, item.scope, to)

	# The scope's name, for the dialog's body. The placeholder is `applies`, not `scope`: i18n-js
	# reads `scope` as the namespace to look the key up in, so passing one called `scope` sent it
	# hunting for `en.Light only.themePage.moveBody` instead of filling the blank.
	get pendingScopeLabel
		pendingScope ? t("themeStudio.scopes.{pendingScope.to}") : ''

	def confirmScope
		const move = pendingScope
		pendingScope = null
		themeOverrides.moveScope(move.name, move.from, move.to) if move

	# Putting the select back where it was, for a move the reader decided against.
	def cancelScope
		pendingScope = null
		# The select still shows the scope that was refused. Re-rendering does not put it back:
		# `item.scope` has not changed, so Imba has no reason to write the property again, and
		# `selected` does not move a select the reader has already changed. Bumping this rebuilds
		# the element, which paints from `selected` and so reads the scope the override really has.
		scopeNonce++
		imba.commit!

	# What this theme changes, as rows: one per variable per scope, since a variable set for light
	# and again for dark is two overrides, and reverting one should leave the other alone.
	get changedRows
		const rows = []
		for override in themeOverrides.list
			rows.push(name: override.name, value: override.value, scope: override.scope, kind: kindOf(override.name, override.value))
		rows.sort do(a, b) a.name < b.name ? -1 : a.name > b.name ? 1 : 0

	# Which tab is open. The editor, not the theme list: a reader who came to build a theme should
	# land on the thing that builds it, and the list is one press away.
	tab = 'theme'
	# Whether the strip has room to be a strip. Spectrum's answer for a narrow space is to put the
	# tabs away behind a picker, which Tabs does with orientation='overflow' — but it is a prop, so
	# it needs a real measurement rather than a media query in a stylesheet.
	narrow = no
	#media = null
	# The theme the reader is about to switch to, held while the dialog asks. Not a boolean "is the
	# dialog open": the id is what the confirm needs, and one field that carries both the question
	# and its subject cannot disagree with itself.
	pendingTheme = null
	# The scope move waiting on a confirm: {name, from, to}, or null.
	pendingScope = null
	scopeNonce = 0
	copied = no
	format = 'imba'
	#copyTimer = null

	def toggleKind kind
		self.kinds = kinds.indexOf(kind) >= 0 ? kinds.filter(do $1 != kind) : kinds.concat(kind)
		self.shown = PAGE_SIZE

	def setSearch value
		self.search = value
		self.shown = PAGE_SIZE

	# The page background of a scheme, which is what a color has to be read against.
	def surface scheme
		const resolved = resolveIn('--spectrum-gray-100', scheme)
		resolved or (scheme == 'dark' ? '#1d1d1d' : '#ffffff')

	# How a color reads on each scheme's background: "4.7 AA" / "2.9 fail".
	def contrastOn value, scheme
		const color = tinycolor(value)
		const against = tinycolor(surface(scheme))
		return null unless color.isValid! and against.isValid!
		const ratio = contrastRatio(color.toRgbString!, against.toRgbString!)
		ratio ? { ratio: Math.round(ratio * 10) / 10, level: contrastLevel(ratio), scheme: scheme } : null

	def readFile file
		return unless file
		const text = await file.text!
		const name = String(file.name or 'theme').replace(/\.(styles\.imba|imba|css)$/, '')
		const found = themeOverrides.import(text, name)
		importMessage = found ? t("themePage.imported", count: found, name: themeOverrides.name) : t("themePage.importEmpty")
		imba.commit!

	def drop e
		draggingFile = no
		readFile(e.dataTransfer.files[0])

	def render
		<self.docs-ThemePage>
			<h1.docs-H1> t("themePage.title")
			<p.docs-DocPage-description> t("themePage.description")

			# The bar stays put while the tabs change under it, because what it holds — the file,
			# undo, how much is changed — is true of the theme rather than of any one panel.
			<div.docs-ThemeBar>
				<div.docs-ThemeBar-group>
					<label.docs-Field.docs-ThemeBar-name>
						<span.docs-Field-label> t("themeStudio.name")
						<input.docs-Input value=themeOverrides.name @change=themeOverrides.rename(e.target.value)>
					<p.docs-ThemeBar-count role='status'>
						# The separator is a character, not a margin: this is a live region, and
						# someone hearing it read out needs the gap as much as someone seeing it.
						<span> t("themePage.found", count: themeOverrides.count)
						if themeOverrides.active and themeOverrides.active.updatedAt
							<span> " · "
							<span.docs-ThemeBar-saved> t("themePage.savedAt", when: when(themeOverrides.active.updatedAt))
				<div.docs-ThemeBar-group>
					<div.docs-ThemeBar-undo role='group' aria-label=t('themePage.historyLabel')>
						<Button size='S' variant='secondary' treatment='outline' icon='Undo'
							disabled=(not themeOverrides.history.canUndo)
							@click=themeOverrides.undo!
						> t("themePage.undo")
						<Button size='S' variant='secondary' treatment='outline' icon='Redo'
							disabled=(not themeOverrides.history.canRedo)
							@click=themeOverrides.redo!
						> t("themePage.redo")
					<div.docs-Segmented role='group' aria-label=t('themeStudio.format')>
						for f in ['imba', 'css']
							<button.docs-Segmented-item
								type='button'
								aria-pressed=(format == f ? 'true' : 'false')
								.is-selected=(format == f)
								@click=(self.format = f)
							> f == 'imba' ? t('themeStudio.formatImba') : t('themeStudio.formatCss')
					<Button size='S' icon='Download' disabled=(not themeOverrides.count) @click=download!> t("themeStudio.download")
					<Button size='S' variant='secondary' treatment='outline' icon='Copy' disabled=(not themeOverrides.count) @click=copy>
						copied ? t('colorStudio.copied') : t('colorStudio.copy')

			<Tabs
				label=t('themePage.title')
				selected=tab
				orientation=(narrow ? 'overflow' : 'horizontal')
				@change=(self.tab = $1.detail.key)
			>
				<Tab value='themes' panel='docs-theme-themes'> t("themePage.themes")
				<Tab value='theme' panel='docs-theme-theme'> t("themeStudio.title")
				<Tab value='look' panel='docs-theme-look'> t("themePage.preview")
				<Tab value='text' panel='docs-theme-text'> t("textStudio.title")
				<Tab value='history' panel='docs-theme-history'> t("themePage.history")

			if tab == 'themes'
				<div.docs-ThemeTab id='docs-theme-themes' role='tabpanel'>
				<section.docs-Panel-card.docs-ThemeManager aria-label=t('themePage.themes')>
					<div.docs-ThemeManager-row>
						<label.docs-Field>
							<span.docs-Field-label> t("themePage.themes")
							<select.docs-Select value=themeOverrides.activeId @change=askSwitch(e.target.value)>
								for theme in themeOverrides.themes
									<option value=theme.id> "{theme.name} ({theme.items.length})"
						<div.docs-ThemeManager-actions>
							<Button size='S' icon='Add' variant='secondary' treatment='outline' @click=themeOverrides.add(t('themePage.newName'))>
								t("themePage.newTheme")
							<Button size='S' icon='Delete' variant='danger' treatment='outline'
								disabled=(themeOverrides.themes.length < 2)
								@click=themeOverrides.removeTheme(themeOverrides.activeId)
							> t("themePage.deleteTheme")
					<label.docs-Drop.docs-ThemeDrop
						.is-dragging=draggingFile
						@dragover.prevent=(self.draggingFile = yes)
						@dragleave=(self.draggingFile = no)
						@drop.prevent=drop
					>
						<input.docs-Drop-input type='file' accept='.imba,.css,text/plain' @change=readFile(e.target.files[0])>
						<Icon name='Import' size='L'>
						<span> t("themePage.drop")
					if importMessage
						<p.docs-Help role='status'> importMessage

			if tab == 'theme'
				<div.docs-ThemeTab id='docs-theme-theme' role='tabpanel'>
					# One card, not two. Adding a variable and finding the variable to add are the
					# same job, and a border between them made them look like separate errands.
					<section.docs-Panel-card.docs-ThemeEditor aria-label=t('themePage.variables')>
						# The form only: the export lives in the bar that spans every tab.
						<ThemePanel names=variableNames showList=no showExport=no framed=no>

						# What this theme changes, always on screen rather than a mode of the list
						# below — the answer to "what have I done so far" should not need a filter
						# turned on to see.
						<div.docs-ThemeChanged>
							<h3.docs-ThemeChanged-head>
								t("themePage.changedHeading")
								<span.docs-ThemeChanged-count> themeOverrides.count
							if themeOverrides.count
								<ul.docs-VarList.docs-VarList--tight>
									for item in changedRows
										# The same three fields as the form above, because an override is the same thing
										# whether it is being made or being changed, and a reader who has just used that
										# form already knows what these do.
										<li.docs-ChangedRow key="changed-{item.name}-{item.scope}">
											<div.docs-ChangedRow-field.docs-ChangedRow-name>
												# A plain box with the browser's completion, like the form's. The rename lands on
												# change rather than on every keystroke: renaming as it is typed would make one
												# override per character on the way to the name that was meant.
												<input.docs-Input
													value=item.name
													aria-label=t('themeStudio.variable')
													@change=renameTyped(item, e.target.value)
												>
											<div.docs-ChangedRow-field.docs-ChangedRow-value>
												# A colour gets the colour field, anything else the plain box — the same
												# split the form makes, so `var(--spectrum-blue-900)` stays as written.
												if item.kind == 'color'
													<ColorField
														size='M'
														value=item.value
														variables=yes
														aria-label=t('themeStudio.value')
														@change=colorSettled(item, e)
													>
												else
													<input.docs-Input
														value=shownValue(item)
														aria-label=t('themeStudio.value')
														@input=liveTyped(item, e.target.value)
														@blur=settle(item)
														@keydown.enter=settle(item)
													>
											<div.docs-ChangedRow-field.docs-ChangedRow-scope>
												# `selected` on the option, not `value` on the select: the select's value is
												# assigned as a property, and in a row rendered from a loop it is set before
												# its options exist, so every row came up reading the first scope whatever it
												# actually held.
												# Both: `selected` on the options for the first paint, and `value` here for every
												# render after it. Neither alone is enough — `value` is assigned before the
												# options exist on the first pass, and `selected` does not move a select that
												# the reader has already changed, so a cancelled move left the box showing the
												# scope it had refused to move to.
												<select.docs-Select key="scope-{item.name}-{item.scope}-{scopeNonce}" value=item.scope aria-label=t('themeStudio.scope') @change=askScope(item, e.target.value)>
													for scope in OVERRIDE_SCOPES
														<option value=scope selected=(scope == item.scope)> t("themeStudio.scopes.{scope}")
											<button.docs-ChangedRow-remove
												type='button'
												aria-label=t("themeStudio.remove", name: item.name)
												@click=themeOverrides.remove(item.name, item.scope)
											> <Icon name='Close' size='S'>
							else
								<p.docs-Help> t("themeStudio.empty")

						# One list for every row: the options are the same in each, and 3,500 options per
						# row would be rebuilt on every keystroke anywhere in the card.
						<datalist id='docs-changed-vars'>
							for name in variableNames
								<option value=name>

						<p.docs-Help> t("themePage.variablesHelp")
						<div.docs-Vars-filters>
							<label.docs-Field>
								<span.docs-Field-label> t("variables.searchLabel")
								<input.docs-Input type='search' placeholder=t('variables.search') value=search @input=setSearch(e.target.value)>
							<label.docs-Field>
								<span.docs-Field-label> t("variables.definedIn")
								<select.docs-Select value=group @change=(self.group = e.target.value)>
									<option value='all'> t("variables.all")
									for g in GROUPS
										<option value=g.value> t("variables.groups.{g.value}")
							<div.docs-Chips role='group' aria-label=t('variables.kindsLabel')>
								for k in KINDS
									<button.docs-Chip
										type='button'
										aria-pressed=(kinds.indexOf(k.value) >= 0 ? 'true' : 'false')
										.is-selected=(kinds.indexOf(k.value) >= 0)
										@click=toggleKind(k.value)
									> t("variables.kinds.{k.value}")
							<label.docs-Field>
								<span.docs-Field-label> t("themePage.usedByComponent")
								<select.docs-Select value=usedBy @change=setUsedBy(e.target.value)>
									<option value=''> t("themePage.anyComponent")
									for id in componentIds
										<option value=id> id
							<label.docs-Field.docs-Field--inline>
								<input type='checkbox' checked=onlyOverridden @change=(self.onlyOverridden = e.target.checked)>
								<span.docs-Field-label> t("themePage.onlyOverridden")
							# The base of a chain rather than the aliases pointing at it: change a root and
							# everything built on it moves, which is usually what theming means.
							<label.docs-Field.docs-Field--inline>
								<input type='checkbox' checked=onlyRoots @change=setOnlyRoots(e.target.checked)>
								<span.docs-Field-label> t("themePage.onlyRoots")
							<label.docs-Field.docs-Field--inline>
								<input type='checkbox' checked=showsUsedBy @change=(self.showsUsedBy = e.target.checked)>
								<span.docs-Field-label> t("themePage.showUsedBy")
						<p.docs-Help role='status'> t("themePage.found", count: filtered.length)
						<ul.docs-VarList>
							for item, index in filtered when index < shown
								const scopes = themeOverrides.scopesFor(item.name)
								const chain = referenceChain(item.name, mapFor(item.group))
								const affected = componentsUsing(item.name)
								const id = "{item.group}-{item.name}"
								<li.docs-VarRow key=id .is-overridden=(scopes.length > 0)>
									<VariableRow
										name=item.name
										kind=item.kind
										value=item.resolved
										label=t("variables.groups.{item.group}")
										chain=chain
										# Which scope, not just that there is one: when an override looks like it did
										# nothing, the reason is almost always that it is on the other scheme.
										badge=(scopes.length ? scopes.map(do t("themePage.scopes.{$1}")).join(', ') : null)
										showsUsedBy=showsUsedBy
										expanded=(expanded == id)
										detailId="detail-{id}"
										onToggle=(do self.expanded = expanded == id ? null : id)
										# Dropping every scope at once: the per-scope revert is in the changed list
										# above, where the scopes are listed one to a row.
										onRemove=(scopes.length ? (do themeOverrides.remove(item.name)) : null)
									>
									if expanded == id
										<div.docs-VarRow-detail id="detail-{id}">
											<dl.docs-VarRow-facts>
												<dt> t("themePage.default")
												<dd>
													<code> item.resolved
													if chain.length > 1
														<span.docs-VarRow-chain>
															for link, at in chain when at > 0
																<span> " → "
																<code> link
												<dt> t("themePage.affects")
												<dd>
													if affected.length
														affected.join(', ')
													else
														t("themePage.affectsNone")
												if item.kind == 'color'
													<dt> t("themePage.contrast")
													<dd>
														for scheme in ['light', 'dark']
															const reading = contrastOn(item.resolved, scheme)
															if reading
																<span.docs-Contrast.docs-Contrast--{reading.level}>
																	"{schemeLabel(scheme)}: {reading.ratio}:1 {reading.level}"
											<div.docs-VarRow-set>
												for scope in OVERRIDE_SCOPES
													const current = themeOverrides.lookup(item.name, scope)
													<label.docs-Field>
														<span.docs-Field-label> t("themeStudio.scopes.{scope}")
														<input.docs-Input
															placeholder=item.resolved
															value=(current or '')
															@change=themeOverrides.set(item.name, e.target.value, scope)
														>
												<Button size='S' variant='secondary' treatment='outline' icon='Revert'
													disabled=(scopes.length == 0)
													@click=themeOverrides.remove(item.name)
												> t("themePage.revert")
						if filtered.length > shown
							<Button size='S' variant='secondary' treatment='outline' @click=(self.shown = shown + PAGE_SIZE)>
								t("variables.more", count: filtered.length - shown)

			if tab == 'look'
				<div.docs-ThemeTab id='docs-theme-look' role='tabpanel'>
				<section.docs-Panel-card aria-label=t('themePage.preview')>
					<p.docs-Help> t("themePage.previewHelp")
					<div.docs-ThemeSamples>
						<ThemeSamples scheme='light'>
						<ThemeSamples scheme='dark'>

			if tab == 'text'
				<div.docs-ThemeTab id='docs-theme-text' role='tabpanel'>
					# The same base-plus-overrides-plus-export shape as the theme itself, which is
					# why it lives here rather than on a page of its own: a theme holds what was
					# changed about Spectrum's variables, this holds what was changed about the
					# site's words, and both come back out as something to paste into a file.
					<section.docs-Panel-card aria-label=t('textStudio.title')>
						<p.docs-Help> t("textStudio.help")
						<TextPanel>

			if tab == 'history'
				<div.docs-ThemeTab id='docs-theme-history' role='tabpanel'>
					<section.docs-Panel-card aria-label=t('themePage.history')>
						<p.docs-Help> t("themePage.historyHelp")
						if themeOverrides.entries.length
							<ol.docs-History>
								for entry, index in themeOverrides.entries
									# Newest last, as it happened. `undoIdx` is how many steps are
									# behind you, so anything at or past it has been undone.
									<li.docs-History-row
										key="{index}-{entry.at}"
										.is-undone=(index >= themeOverrides.history.undoIdx)
									>
										<span.docs-History-what> historyLabel(entry)
										<span.docs-History-when> when(entry.at)
						else
							<p.docs-Help> t("themePage.historyEmpty")

			if pendingScope
				<AlertDialog
					open=yes
					variant='warning'
					heading=t('themePage.moveHeading')
					primaryLabel=t('themePage.moveConfirm')
					cancelLabel=t('themePage.moveCancel')
					@primary=confirmScope
					@cancel=cancelScope
				>
					t("themePage.moveBody", { name: pendingScope.name, applies: pendingScopeLabel })

			if pendingTheme
				# No Underlay: AlertDialog opens a real <dialog> with showModal, which dims the page
				# and makes the rest of it inert by itself. Adding one would stack two dimmers.
				<AlertDialog
					open=yes
					variant='warning'
					heading=t('themePage.switchHeading')
					primaryLabel=t('themePage.switchConfirm')
					cancelLabel=t('themePage.switchCancel')
					@primary=confirmSwitch
					@cancel=(self.pendingTheme = null)
				>
					t("themePage.switchBody", name: pendingThemeName, count: themeOverrides.entries.length)

# The render reads `themeOverrides` throughout; `reactive` redraws the page when they change.
reactive(ThemePage)
