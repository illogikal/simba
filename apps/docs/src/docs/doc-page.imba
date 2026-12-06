import './docs.css'
import { onSnapshot } from 'mobx-state-tree'
import { createPlayground } from './playground'
import { previews } from '../components/previews.generated'
import { PropsForm } from './props-form'
import { ModsPanel } from './mods-panel'
import { ApiTable } from './api-table'
import { VisionFilters, VISION_MODES } from './vision'
import { CodeEditor } from '../editor/code-editor'
import { Button } from 'imba-spectrum-next/button'

const TABS = [
	{ id: 'options', label: 'Options' }
	{ id: 'code', label: 'Code' }
	{ id: 'api', label: 'API' }
	{ id: 'mods', label: 'Mods' }
]

const BACKGROUNDS = [
	{ value: 'auto', label: 'Auto' }
	{ value: 'default', label: 'Page' }
	{ value: 'light', label: 'Light' }
	{ value: 'dark', label: 'Dark' }
	{ value: 'checker', label: 'Checkerboard' }
]

# Documentation page for one component, driven entirely by its doc spec:
# live preview, presets, options form, two-way code editor, API tables and --mod-* overrides.
export tag DocPage
	prop spec

	playground = null
	tab = 'options'
	background = 'auto'
	vision = 'none'
	copied = null
	#spec_id = null
	#dispose = null
	#copy_timer = null

	def setup_playground
		return if #spec_id == spec.id
		#dispose..call!
		#spec_id = spec.id
		playground = createPlayground(spec, globalThis.location.search)
		#dispose = onSnapshot(playground) do
			write_url!
			imba.commit!

	def unmount
		#dispose..call!
		#spec_id = null

	def write_url
		const query = playground.query
		const url = globalThis.location.pathname + (query ? "?{query}" : '') + globalThis.location.hash
		globalThis.history.replaceState(globalThis.history.state, '', url)

	get stage_background
		background == 'auto' ? playground.stage : background

	get style_text
		Object.entries(playground.modMap).map(do([k, v]) "{k}: {v};").join(' ')

	get issues
		[
			...playground.errors.map(do(i) { ...i, severity: 'error' })
			...playground.warnings.map(do(i) { ...i, severity: 'warning' })
		]

	def apply_code code
		playground.applyCode(code)
		imba.commit!

	def copy text, what
		try
			await globalThis.navigator.clipboard.writeText(text)
			copied = what
		catch
			copied = 'failed'
		globalThis.clearTimeout(#copy_timer)
		#copy_timer = globalThis.setTimeout((do
			copied = null
			imba.commit!
		), 1500)
		imba.commit!

	def select_tab id
		tab = id
		playground.clearIssues! if id != 'code'

	def tab_keydown e
		const ids = TABS.map(do $1.id)
		const i = ids.indexOf(tab)
		let next = null
		next = ids[(i + 1) % ids.length] if e.key == 'ArrowRight'
		next = ids[(i - 1 + ids.length) % ids.length] if e.key == 'ArrowLeft'
		if next
			e.preventDefault!
			select_tab(next)
			imba.commit!
			self.querySelector("#tab-{next}")..focus!

	def render
		setup_playground!
		const Preview = previews[spec.id]
		<self.isn-DocPage>
			<VisionFilters>
			<header.isn-DocPage-header>
				<h1.isn-H1> spec.name
				<p.isn-DocPage-description> spec.description

			<section.isn-Stage aria-label="{spec.name} preview">
				<div.isn-Stage-toolbar>
					<label.isn-Field.isn-Field--inline>
						<span.isn-Field-label> "Preset"
						<select.isn-Select
							value=(playground.preset or '')
							@change=(playground.applyPreset(e.target.value) if e.target.value)
						>
							<option value='' selected=!playground.preset> "Custom"
							for p in (spec.presets or [])
								<option value=p.name selected=(playground.preset == p.name)> p.name
					<label.isn-Field.isn-Field--inline>
						<span.isn-Field-label> "Background"
						<select.isn-Select value=background @change=(background = e.target.value)>
							for b in BACKGROUNDS
								<option value=b.value selected=(background == b.value)> b.label
					<label.isn-Field.isn-Field--inline>
						<span.isn-Field-label> "Vision"
						<select.isn-Select value=vision @change=(vision = e.target.value)>
							for m in VISION_MODES
								<option value=m.value selected=(vision == m.value)> m.label
					<span.isn-Stage-spacer>
					<Button size='S' variant='secondary' treatment='outline' icon='Link' @click=copy(globalThis.location.href, 'link')>
						copied == 'link' ? 'Link copied' : 'Copy link'
					<Button size='S' variant='secondary' treatment='outline' @click=playground.reset!> 'Reset'
				<div$stage.isn-Stage-canvas.isn-Stage-canvas--{stage_background}
					style=(vision == 'none' ? '' : "filter: url(#isn-vision-{vision})")
				>
					if Preview
						<{Preview} values=playground.valueMap style_text=style_text>
					else
						<p.isn-Help> "No preview for {spec.id}."

			<div.isn-Tabs role='tablist' aria-label='Documentation sections' @keydown=tab_keydown>
				for t in TABS
					<button.isn-Tab
						id="tab-{t.id}"
						role='tab'
						type='button'
						aria-selected=(tab == t.id ? 'true' : 'false')
						aria-controls="panel-{t.id}"
						tabIndex=(tab == t.id ? 0 : -1)
						.is-selected=(tab == t.id)
						@click=select_tab(t.id)
					> t.label

			<section.isn-Panel id="panel-{tab}" role='tabpanel' aria-labelledby="tab-{tab}">
				if tab == 'options'
					<PropsForm playground=playground>
				elif tab == 'code'
					<div.isn-CodePanel>
						<div.isn-CodePanel-bar>
							<span.isn-CodePanel-status .is-error=(playground.errors.length > 0)>
								if playground.errors.length
									"{playground.errors.length} problem{playground.errors.length == 1 ? '' : 's'} — the preview keeps the last valid code"
								elif playground.warnings.length
									playground.warnings[0].message
								else
									"Edit the code: the preview and options follow"
							<Button size='S' variant='secondary' treatment='outline' icon='Copy' @click=copy(playground.code, 'code')>
								copied == 'code' ? 'Copied' : 'Copy code'
						<CodeEditor.isn-CodePanel-editor value=playground.code issues=issues @change=apply_code(e.detail)>
						if playground.errors.length
							<ul.isn-Issues>
								for issue in playground.errors
									<li> "Line {issue.line}: {issue.message}"
				elif tab == 'api'
					<ApiTable spec=spec>
				elif tab == 'mods'
					<ModsPanel playground=playground preview_root=$stage>
