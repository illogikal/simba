import './docs.css'
import { onSnapshot } from 'mobx-state-tree'
import { createPlayground } from './playground'
import { PropsForm } from './props-form'
import { ModsPanel } from './mods-panel'
import { ApiTable } from './api-table'
import { VisionFilters, VISION_MODES } from './vision'
import { CodeEditor } from '../editor/code-editor'
import { Button } from 'simba/button'
import { Picker } from 'simba/picker'
import { t } from '../i18n/index'
import { inPageLanguage } from './page-words'

# labels: t("docPage.tabs.<id>"), t("docPage.backgrounds.<value>")
const TABS = [
	{ id: 'options' }
	{ id: 'code' }
	{ id: 'api' }
	{ id: 'mods' }
]

const BACKGROUNDS = [
	{ value: 'auto' }
	{ value: 'default' }
	{ value: 'light' }
	{ value: 'dark' }
	{ value: 'checker' }
]

# Documentation page for one component, driven entirely by its doc spec:
# live preview, presets, options form, two-way code editor, API tables and --mod-* overrides.
const MODAL_COMPONENTS = ['dialog', 'drawer', 'modal']

export tag DocPage
	prop spec
	# its preview tag (see component-loader.imba)
	prop preview

	playground = null
	tab = 'options'
	background = 'auto'
	vision = 'none'
	copied = null
	#specId = null
	#dispose = null
	#copyTimer = null

	def setupPlayground
		return if #specId == spec.id
		#dispose..call!
		#specId = spec.id
		playground = createPlayground(spec, globalThis.location.search)
		#dispose = onSnapshot(playground) do
			writeUrl!
			imba.commit!

	def unmount
		#dispose..call!
		#specId = null

	def writeUrl
		const query = playground.query
		const url = globalThis.location.pathname + (query ? "?{query}" : '') + globalThis.location.hash
		globalThis.history.replaceState(globalThis.history.state, '', url)

	get stageBackground
		background == 'auto' ? playground.stage : background

	# A component that changes its own state — an action bar closing itself — says so here, and
	# the playground takes it as if the control had been used: the options form, the URL and the
	# code window all follow, instead of the preview and the controls disagreeing.
	def changeValue key, value
		playground.set(key, value)
		imba.commit!

	get styleText
		Object.entries(playground.modMap).map(do([k, v]) "{k}: {v};").join(' ')

	get issues
		[
			...playground.errors.map(do(i) { ...i, severity: 'error' })
			...playground.warnings.map(do(i) { ...i, severity: 'warning' })
		]

	def applyCode code
		playground.applyCode(code)
		imba.commit!

	def copy text, what
		try
			await globalThis.navigator.clipboard.writeText(text)
			copied = what
		catch
			copied = 'failed'
		globalThis.clearTimeout(#copyTimer)
		#copyTimer = globalThis.setTimeout((do
			copied = null
			imba.commit!
		), 1500)
		imba.commit!

	def selectTab id
		tab = id
		playground.clearIssues! if id != 'code'

	def tabKeydown e
		const ids = TABS.map(do $1.id)
		const i = ids.indexOf(tab)
		let next = null
		next = ids[(i + 1) % ids.length] if e.key == 'ArrowRight'
		next = ids[(i - 1 + ids.length) % ids.length] if e.key == 'ArrowLeft'
		if next
			e.preventDefault!
			selectTab(next)
			imba.commit!
			self.querySelector("#tab-{next}")..focus!

	# Which props mean "showing the part that is normally hidden". A component names its own:
	# `open` on a popover or menu, `expanded` on a disclosure, `openFacet` on the font field,
	# which takes a facet name rather than a flag.
	def openValuesFor spec, values
		const next = { ...values }
		const props = spec and spec.props or {}
		# Three components open by calling `showModal()` on a real `<dialog>`, and a dialog that
		# is not yet in the document throws when told to — which it is here, because this copy is
		# built in one go and attached after. The throw takes the whole render with it, so the
		# page never finished switching tabs.
		#
		# They are left shut. A modal fills the screen whether or not anyone wanted to look at
		# it, so a hidden copy of one is the wrong thing to open anyway; their hooks are read
		# from the preview in whatever state the reader has put it in.
		return next if MODAL_COMPONENTS.indexOf(spec and spec.id) >= 0
		next.open = yes if props.open and props.open.type == 'boolean'
		next.expanded = yes if props.expanded and props.expanded.type == 'boolean'
		next.showMenu = yes if props.showMenu and props.showMenu.type == 'boolean'
		next

	get presetOptions
		# the line break at the end keeps a lone preset whose name holds a comma in one piece
		(spec.presets or []).map(do(p) "{p.id}={p.name}\n").join('')

	get backgroundOptions
		BACKGROUNDS.map(do(b) "{b.value}={t("docPage.backgrounds.{b.value}")}").join('\n')

	get visionOptions
		VISION_MODES.map(do(m) "{m.value}={t("vision.{m.value}")}").join('\n')

	# Names each toolbar Picker by the label beside it and the value it shows, the way a
	# native select inside its label was named.
	def rendered
		for label in querySelectorAll('.docs-Stage-toolbar .docs-Field-label[id]')
			const button = label.parentElement.querySelector('button.spectrum-Picker')
			continue unless button
			button.id ||= "{label.id}-button"
			button.setAttribute('aria-labelledby', "{label.id} {button.id}")

	def render
		setupPlayground!
		const Preview = preview
		# The playground's values with every "open" turned on, so the copy above draws the parts
		# a shut component keeps out of the page. Only props the component actually declares are
		# touched — `storeFactory` drops what it does not recognise, so a blanket `open: yes`
		# would be silently ignored by some components and misleading in the panel.
		const openedValues = openValuesFor(spec, playground.valueMap)
		<self.docs-DocPage>
			<VisionFilters>
			<header.docs-DocPage-header>
				<h1.docs-H1> spec.name
				<p.docs-DocPage-description> spec.description

			<section.docs-Stage aria-label=t("docPage.previewRegion", name: spec.name)>
				<div.docs-Stage-toolbar>
					# The toolbar's three Pickers keep the docs' own labels beside them; `rendered` names
					# each Picker's button by its label and its value. Options are one per line, since a
					# preset's name may hold a comma. Size M is 32px, as tall as the selects they
					# replaced, so the stage sits where it did.
					<div.docs-Field.docs-Field--inline>
						<span.docs-Field-label#docs-toolbar-preset-label> t("docPage.preset")
						<Picker.docs-ToolbarPicker
							options=presetOptions
							value=(playground.preset or '')
							placeholder=t("docPage.custom")
							size='M'
							@change=(playground.applyPreset(e.detail.value) if e.detail and e.detail.value)
						>
					<div.docs-Field.docs-Field--inline>
						<span.docs-Field-label#docs-toolbar-background-label> t("docPage.background")
						<Picker.docs-ToolbarPicker
							options=backgroundOptions
							value=background
							size='M'
							@change=(background = e.detail.value if e.detail and e.detail.value)
						>
					<div.docs-Field.docs-Field--inline>
						<span.docs-Field-label#docs-toolbar-vision-label> t("docPage.vision")
						<Picker.docs-ToolbarPicker
							options=visionOptions
							value=vision
							size='M'
							@change=(vision = e.detail.value if e.detail and e.detail.value)
						>
					<span.docs-Stage-spacer>
					<Button variant='secondary' treatment='outline' icon='Link' @click=copy(globalThis.location.href, 'link')>
						copied == 'link' ? t('docPage.linkCopied') : t('docPage.copyLink')
					<Button variant='secondary' treatment='outline' @click=playground.reset!> t('docPage.reset')
				<div$stage.docs-Stage-canvas.docs-Stage-canvas--{stageBackground}
					style=(vision == 'none' ? '' : "filter: url(#docs-vision-{vision})")
				>
					if Preview
						<{Preview} values=inPageLanguage(spec, playground.valueMap) styleText=styleText change=(do(key, value) changeValue(key, value))>
					else
						<p.docs-Help> t("docPage.noPreview", id: spec.id)
					# A second copy of the preview with everything open, off to the side where
					# nobody sees it, for the Mods panel to measure against.
					#
					# Most of a component's hooks belong to parts that are only drawn while open:
					# a combo box's menu and popover are 202 of its rows, and with them shut there
					# is nothing in the page to read them from — which is why the Current column
					# was blank for all 202. Opening the real preview to measure it would mean
					# flickering the thing the reader is looking at, so a copy is opened instead.
					#
					# Only while the Mods tab is showing: it is a second render tree of the whole
					# component, and no other tab asks anything of it.
					if Preview and tab == 'mods'
						<div.docs-Stage-measure aria-hidden='true' inert=yes>
							<{Preview} values=inPageLanguage(spec, openedValues) styleText=styleText change=(do(key, value) yes)>

			<div.docs-DocTabs role='tablist' aria-label=t('docPage.sections') @keydown=tabKeydown>
				for item in TABS
					<button.docs-DocTab
						id="tab-{item.id}"
						role='tab'
						type='button'
						aria-selected=(tab == item.id ? 'true' : 'false')
						aria-controls="panel-{item.id}"
						tabIndex=(tab == item.id ? 0 : -1)
						.is-selected=(tab == item.id)
						@click=selectTab(item.id)
					> t("docPage.tabs.{item.id}")

			<section.docs-Panel id="panel-{tab}" role='tabpanel' aria-labelledby="tab-{tab}">
				if tab == 'options'
					<PropsForm playground=playground>
				elif tab == 'code'
					<div.docs-CodePanel>
						<div.docs-CodePanel-bar>
							<span.docs-CodePanel-status .is-error=(playground.errors.length > 0)>
								if playground.errors.length
									t("docPage.code.problems", count: playground.errors.length)
								elif playground.warnings.length
									playground.warnings[0].message
								else
									t("docPage.code.hint")
							<Button variant='secondary' treatment='outline' icon='Copy' @click=copy(playground.code, 'code')>
								copied == 'code' ? t('docPage.code.copied') : t('docPage.code.copy')
						<CodeEditor.docs-CodePanel-editor value=playground.code issues=issues @change=applyCode(e.detail)>
						if playground.errors.length
							<ul.docs-Issues>
								for issue in playground.errors
									<li> t("docPage.code.issue", line: issue.line, message: issue.message)
				elif tab == 'api'
					<ApiTable spec=spec>
				elif tab == 'mods'
					<ModsPanel playground=playground previewRoot=$stage>
