import './docs.css'
import { onSnapshot } from 'mobx-state-tree'
import { createPlayground } from './playground'
import { PropsForm } from './props-form'
import { ModsPanel } from './mods-panel'
import { ApiTable } from './api-table'
import { VisionFilters, VISION_MODES } from './vision'
import { CodeEditor } from '../editor/code-editor'
import { Button } from 'simba/button'
import { t } from '../i18n/index'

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

	def render
		setupPlayground!
		const Preview = preview
		<self.docs-DocPage>
			<VisionFilters>
			<header.docs-DocPage-header>
				<h1.docs-H1> spec.name
				<p.docs-DocPage-description> spec.description

			<section.docs-Stage aria-label=t("docPage.previewRegion", name: spec.name)>
				<div.docs-Stage-toolbar>
					<label.docs-Field.docs-Field--inline>
						<span.docs-Field-label> t("docPage.preset")
						<select.docs-Select
							value=(playground.preset or '')
							@change=(playground.applyPreset(e.target.value) if e.target.value)
						>
							<option value='' selected=!playground.preset> t("docPage.custom")
							for p in (spec.presets or [])
								<option value=p.id selected=(playground.preset == p.id)> p.name
					<label.docs-Field.docs-Field--inline>
						<span.docs-Field-label> t("docPage.background")
						<select.docs-Select value=background @change=(background = e.target.value)>
							for b in BACKGROUNDS
								<option value=b.value selected=(background == b.value)> t("docPage.backgrounds.{b.value}")
					<label.docs-Field.docs-Field--inline>
						<span.docs-Field-label> t("docPage.vision")
						<select.docs-Select value=vision @change=(vision = e.target.value)>
							for m in VISION_MODES
								<option value=m.value selected=(vision == m.value)> t("vision.{m.value}")
					<span.docs-Stage-spacer>
					<Button size='S' variant='secondary' treatment='outline' icon='Link' @click=copy(globalThis.location.href, 'link')>
						copied == 'link' ? t('docPage.linkCopied') : t('docPage.copyLink')
					<Button size='S' variant='secondary' treatment='outline' @click=playground.reset!> t('docPage.reset')
				<div$stage.docs-Stage-canvas.docs-Stage-canvas--{stageBackground}
					style=(vision == 'none' ? '' : "filter: url(#docs-vision-{vision})")
				>
					if Preview
						<{Preview} values=playground.valueMap styleText=styleText change=(do(key, value) changeValue(key, value))>
					else
						<p.docs-Help> t("docPage.noPreview", id: spec.id)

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
							<Button size='S' variant='secondary' treatment='outline' icon='Copy' @click=copy(playground.code, 'code')>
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
