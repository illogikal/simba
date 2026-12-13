import { onSnapshot } from 'mobx-state-tree'
import tinycolor from 'tinycolor2'
import { themeOverrides } from '../theme-overrides.store'
import { ThemePanel } from '../theme-panel'
import { OVERRIDE_SCOPES } from '../theme-overrides'
import { collectVariables, filterVariables, GROUPS, kindOf, KINDS, referenceChain, referenceOf } from '../css-vars'
import { componentsAffected, contrastLevel, contrastRatio, dependentsIndex, usageIndex } from '../theme-insight'
import { docIds } from '../registry'
import { Button } from 'simba/button'
import { Icon } from 'simba/icon'
import { ProgressCircle } from 'simba/progress-circle'
import { t } from '../../i18n/index'

const PAGE_SIZE = 40

# the labels are looked up by name, not built from it, so every t() key stays greppable
export def schemeLabel scheme
	scheme == 'dark' ? t('themePage.scheme.dark') : t('themePage.scheme.light')

# A page's worth of components in one colour scheme, laid out the way an app would use them,
# so a theme can be judged on something that looks like a screen rather than on swatches.
tag ThemeSamples
	prop scheme = 'light'

	def render
		<self.isn-ThemeSample.spectrum.spectrum--{scheme}.spectrum--medium>
			<div.isn-ThemeSample-head>
				<h3.isn-H4> schemeLabel(scheme)
			<div.isn-ThemeSample-toolbar>
				# icon-only buttons name themselves with label + hideLabel; aria-label would land
				# on the wrapper, not on the real button inside
				<Button size='S' icon='Edit' label=t('themePage.sample.edit') hideLabel>
				<Button size='S' variant='secondary' treatment='outline' icon='Copy' label=t('themePage.sample.copy') hideLabel>
				<Button size='S' variant='danger' treatment='outline' icon='Delete' label=t('themePage.sample.delete') hideLabel>
				<ProgressCircle size='S' label=t('themePage.sample.working')>
			<div.isn-ThemeSample-card>
				<h4.isn-ThemeSample-title> t("themePage.sample.title")
				<p.isn-ThemeSample-text> t("themePage.sample.text")
				<label.isn-Field>
					<span.isn-Field-label> t("themePage.sample.field")
					<input.isn-Input value=t('themePage.sample.fieldValue') readonly>
				<div.isn-ThemeSample-actions>
					<Button size='M'> t("themePage.sample.save")
					<Button size='M' variant='secondary' treatment='outline'> t("themePage.sample.cancel")
			<div.isn-ThemeSample-row>
				<Button size='M' variant='primary'> t("themePage.sample.primary")
				<Button size='M' variant='success' icon='Checkmark'> t("themePage.sample.done")
				<Button size='M' variant='warning'> t("themePage.sample.careful")
				<Icon name='Star' size='M' label=t('themePage.sample.star')>
				<ProgressCircle size='M' value=66 label=t('themePage.sample.progress')>

# The whole theme in one place: the panel from the color studio, what it looks like in both
# colour schemes at once, and every variable the page declares — with what it is built from,
# which components it reaches, and whether the colour can be read.
export tag ThemePage
	vars = []
	rawByName = new Map
	groupMaps = new Map
	usage = new Map
	dependents = new Map
	search = ''
	group = 'all'
	kinds = []
	onlyOverridden = no
	shown = PAGE_SIZE
	draggingFile = no
	importMessage = null
	expanded = null
	#off = null

	def mount
		#off = onSnapshot(themeOverrides) do imba.commit!
		# after the first paint: the stylesheets are all there and the page is already on screen
		globalThis.requestAnimationFrame do
			read!
			imba.commit!

	def unmount
		#off..call!

	def read
		const sheets = globalThis.document.styleSheets
		const collected = collectVariables(sheets)
		# global values, then one map per group over the top of them: the same name has a
		# different value in light and in dark, and resolving without the group would show one
		# scheme's colour for both.
		const global = new Map
		for item in collected when item.group == 'global'
			global.set(item.name, item.raw) unless global.has(item.name)
		const byGroup = new Map
		for item in collected when item.group != 'global'
			byGroup.set(item.group, new Map(global)) unless byGroup.has(item.group)
			byGroup.get(item.group).set(item.name, item.raw)
		rawByName = global
		groupMaps = byGroup
		dependents = dependentsIndex(global)
		usage = usageIndex(sheets, docIds)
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
	# Spectrum writes colours as `rgb(var(--spectrum-blue-800-rgb))` — is expanded in place, or
	# the row would show an expression where a colour belongs and the contrast reading would
	# have nothing to measure.
	def resolveIn name, group = 'global'
		const resolved = through(name, mapFor(group))
		# a global variable can point at a colour that only the schemes declare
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
		filterVariables(vars, search: search, kinds: kinds, group: group, onlyReferences: no).filter do(item)
			not onlyOverridden or themeOverrides.scopesFor(item.name).length

	def toggleKind kind
		self.kinds = kinds.indexOf(kind) >= 0 ? kinds.filter(do $1 != kind) : kinds.concat(kind)
		self.shown = PAGE_SIZE

	def setSearch value
		self.search = value
		self.shown = PAGE_SIZE

	# The page background of a scheme, which is what a colour has to be read against.
	def surface scheme
		const resolved = resolveIn('--spectrum-gray-100', scheme)
		resolved or (scheme == 'dark' ? '#1d1d1d' : '#ffffff')

	# How a colour reads on each scheme's background: "4.7 AA" / "2.9 fail".
	def contrastOn value, scheme
		const colour = tinycolor(value)
		const against = tinycolor(surface(scheme))
		return null unless colour.isValid! and against.isValid!
		const ratio = contrastRatio(colour.toRgbString!, against.toRgbString!)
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
		<self.isn-ThemePage>
			<h1.isn-H1> t("themePage.title")
			<p.isn-DocPage-description> t("themePage.description")

			<section.isn-Panel-card.isn-ThemeManager aria-label=t('themePage.themes')>
				<div.isn-ThemeManager-row>
					<label.isn-Field>
						<span.isn-Field-label> t("themePage.themes")
						<select.isn-Select value=themeOverrides.activeId @change=themeOverrides.select(e.target.value)>
							for theme in themeOverrides.themes
								<option value=theme.id> "{theme.name} ({theme.items.length})"
					<div.isn-ThemeManager-actions>
						<Button size='S' icon='Add' variant='secondary' treatment='outline' @click=themeOverrides.add(t('themePage.newName'))>
							t("themePage.newTheme")
						<Button size='S' icon='Delete' variant='danger' treatment='outline'
							disabled=(themeOverrides.themes.length < 2)
							@click=themeOverrides.removeTheme(themeOverrides.activeId)
						> t("themePage.deleteTheme")
				<label.isn-Drop.isn-ThemeDrop
					.is-dragging=draggingFile
					@dragover.prevent=(self.draggingFile = yes)
					@dragleave=(self.draggingFile = no)
					@drop.prevent=drop
				>
					<input.isn-Drop-input type='file' accept='.imba,.css,text/plain' @change=readFile(e.target.files[0])>
					<Icon name='Import' size='L'>
					<span> t("themePage.drop")
				if importMessage
					<p.isn-Help role='status'> importMessage

			<ThemePanel>

			<section.isn-Panel-card aria-label=t('themePage.preview')>
				<h2.isn-H2> t("themePage.preview")
				<p.isn-Help> t("themePage.previewHelp")
				<div.isn-ThemeSamples>
					<ThemeSamples scheme='light'>
					<ThemeSamples scheme='dark'>

			<section.isn-Panel-card aria-label=t('themePage.variables')>
				<h2.isn-H2> t("themePage.variables")
				<p.isn-Help> t("themePage.variablesHelp")
				<div.isn-Vars-filters>
					<label.isn-Field>
						<span.isn-Field-label> t("variables.searchLabel")
						<input.isn-Input type='search' placeholder=t('variables.search') value=search @input=setSearch(e.target.value)>
					<label.isn-Field>
						<span.isn-Field-label> t("variables.definedIn")
						<select.isn-Select value=group @change=(self.group = e.target.value)>
							<option value='all'> t("variables.all")
							for g in GROUPS
								<option value=g.value> t("variables.groups.{g.value}")
					<div.isn-Chips role='group' aria-label=t('variables.kindsLabel')>
						for k in KINDS
							<button.isn-Chip
								type='button'
								aria-pressed=(kinds.indexOf(k.value) >= 0 ? 'true' : 'false')
								.is-selected=(kinds.indexOf(k.value) >= 0)
								@click=toggleKind(k.value)
							> t("variables.kinds.{k.value}")
					<label.isn-Field.isn-Field--inline>
						<input type='checkbox' checked=onlyOverridden @change=(self.onlyOverridden = e.target.checked)>
						<span.isn-Field-label> t("themePage.onlyOverridden")
				<p.isn-Help role='status'> t("themePage.found", count: filtered.length)
				<ul.isn-VarList>
					for item, index in filtered when index < shown
						const scopes = themeOverrides.scopesFor(item.name)
						const chain = referenceChain(item.name, mapFor(item.group))
						const affected = componentsAffected(item.name, usage, dependents)
						<li.isn-VarRow key="{item.group}-{item.name}" .is-overridden=(scopes.length > 0)>
							<button.isn-VarRow-head
								type='button'
								aria-expanded=(expanded == "{item.group}-{item.name}" ? 'true' : 'false')
								@click=(self.expanded = expanded == "{item.group}-{item.name}" ? null : "{item.group}-{item.name}")
							>
								if item.kind == 'color'
									<span.isn-Swatch.isn-Swatch--static> <span style="background: {item.resolved}">
								<code.isn-VarRow-name> item.name
								<span.isn-VarRow-group> t("variables.groups.{item.group}")
								<span.isn-VarRow-value> item.resolved
								if scopes.length
									<span.isn-VarRow-badge> t("themePage.overridden")
							if expanded == "{item.group}-{item.name}"
								<div.isn-VarRow-detail>
									<dl.isn-VarRow-facts>
										<dt> t("themePage.default")
										<dd>
											<code> item.resolved
											if chain.length > 1
												<span.isn-VarRow-chain>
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
														<span.isn-Contrast.isn-Contrast--{reading.level}>
															"{schemeLabel(scheme)}: {reading.ratio}:1 {reading.level}"
									<div.isn-VarRow-set>
										for scope in OVERRIDE_SCOPES
											const current = themeOverrides.lookup(item.name, scope)
											<label.isn-Field>
												<span.isn-Field-label> t("themeStudio.scopes.{scope}")
												<input.isn-Input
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
