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
import { VisuallyHidden } from 'simba/visually-hidden'
import { reactive } from 'simba/store-tag'
import { t } from '../i18n/index'
import { inPageLanguage } from './page-words'
import { app } from '../app.store'
import { docIds } from './registry'
import { markComponents, clearComponentMarks, elementAt, measure, stepUp, anyEdge } from './stage-tools'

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
	# What measure is reporting, or null when the cursor is not over anything in the stage.
	box = null
	#specId = null
	#dispose = null
	#copyTimer = null
	# The element measure last reported on, kept so the up key can re-measure from the same place
	# without the cursor having to move.
	#at = null
	#keys = null

	def setupPlayground
		return if #specId == spec.id
		#dispose..call!
		#specId = spec.id
		playground = createPlayground(spec, globalThis.location.search, app.specs.at(spec.id))
		#dispose = onSnapshot(playground) do
			writeUrl!
			# What the reader left this component set to, so opening it again next week starts
			# where they were. Only the values that differ from the spec's defaults — see
			# `remembered` in playground.ts.
			app.specs.remember(spec.id, playground.remembered)
			imba.commit!
		# Hydrating from a remembered snapshot changes what the page shows without going through a
		# snapshot handler, so the address would still read `/components/button` while the stage
		# showed something else — and Copy link, which is right there in the toolbar, would hand
		# someone a link that does not show what the sender is looking at.
		writeUrl! if playground.query

	def mount
		#keys = do(e) pageKeydown(e)
		globalThis.document.addEventListener('keydown', #keys)

	def unmount
		#dispose..call!
		#specId = null
		globalThis.document.removeEventListener('keydown', #keys) if #keys
		#keys = null
		# Leaving the page leaves nothing drawn over the next one. The toggles themselves stay on,
		# deliberately: the whole reason they live on the app store is to survive navigation.
		box = null
		#at = null

	# `o` and `m`, as Storybook binds them, listened for on the document rather than the stage:
	# the stage is not focusable and a reader pressing `o` is almost never pointing at it.
	#
	# The guard is the part that matters. This page holds a Monaco editor, a code window, the
	# options form and the mods filter, so a bare letter has to be ignored whenever it is being
	# typed into something — otherwise writing "model" into a field flickers the stage three times.
	def pageKeydown e
		return if e.metaKey or e.ctrlKey or e.altKey
		return if typingIn(e.target)
		if e.key == 'o'
			app.tools.toggleOutline!
			markOutline!
			imba.commit!
		elif e.key == 'm'
			app.tools.toggleMeasure!
			box = null unless app.tools.measure
			imba.commit!
		# While measuring, the arrow keys walk up and back down the tree from whatever the cursor
		# is over — the thing Storybook has no answer for, and the components where measure is
		# most useful are exactly the nested ones.
		elif app.tools.measure and #at and (e.key == 'ArrowUp' or e.key == 'ArrowDown')
			e.preventDefault!
			e.key == 'ArrowUp' ? app.tools.upOne! : app.tools.downOne!
			remeasure!
			imba.commit!

	# Whether a keystroke is going into something the reader is writing in. Monaco renders a real
	# textarea, so it is caught by the first test; the `contenteditable` and role checks are for
	# anything that is editable without being an input.
	def typingIn target
		return no unless target and target.tagName
		const tag = target.tagName.toLowerCase()
		return yes if tag == 'input' or tag == 'textarea' or tag == 'select'
		return yes if target.isContentEditable
		return yes if target.closest and target.closest('[contenteditable="true"], .monaco-editor, [role="textbox"]')
		no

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
		markOutline!

	# Puts `.is-component` on simba's own roots in the stage, and takes it off when the toggle goes
	# off. Runs after every render because the preview rebuilds whenever a prop changes — and
	# returns early when the toggle is off, so a Table with many rows is not walked for nothing.
	def markOutline
		return unless $stage
		return clearComponentMarks($stage) unless app.tools.outline
		markComponents($stage, docIds)

	# ---- measure ----------------------------------------------------------------
	#
	# Hover-only, as Storybook's is: nothing is selected and nothing persists. `pointermove`
	# rather than `mouseover`, so moving within one element still re-reads it — a component that
	# resizes under the cursor should report its new size, not the one it had on entry.

	def measureAt x, y
		return unless $stage and app.tools.measure
		const found = elementAt(x, y, $stage)
		unless found
			#at = null
			box = null
			return
		#at = found
		box = measure(stepUp(found, app.tools.up, $stage), $stage, docIds)

	def stageMove e
		# A new element under the cursor starts again from the innermost, so the up key's depth
		# never sticks to something the reader has already moved away from.
		app.tools.atInnermost! if #at and elementAt(e.x, e.y, $stage) != #at
		measureAt(e.x, e.y)

	def stageLeave
		#at = null
		box = null

	# Re-measures the element already under the cursor, for when the depth changes rather than
	# the cursor.
	def remeasure
		return unless $stage and app.tools.measure and #at
		box = measure(stepUp(#at, app.tools.up, $stage), $stage, docIds)

	# One of the overlay's rectangles, placed where `stage-tools` measured it.
	def boxStyle at
		"inset-block-start: {at.top}px; inset-inline-start: {at.left}px; inline-size: {at.width}px; block-size: {at.height}px"

	# A value label against one edge, centred in the gap between the two boxes it measures: the
	# margin value sits between the margin box and the border box, the padding value between the
	# border box and the content box.
	def edgeStyle outer, inner, side
		if side == 'top'
			"inset-block-start: {outer.top}px; inset-inline-start: {inner.left}px; inline-size: {inner.width}px; block-size: {inner.top - outer.top}px"
		elif side == 'bottom'
			"inset-block-start: {inner.top + inner.height}px; inset-inline-start: {inner.left}px; inline-size: {inner.width}px; block-size: {outer.top + outer.height - inner.top - inner.height}px"
		elif side == 'left'
			"inset-block-start: {inner.top}px; inset-inline-start: {outer.left}px; inline-size: {inner.left - outer.left}px; block-size: {inner.height}px"
		else
			"inset-block-start: {inner.top}px; inset-inline-start: {inner.left + inner.width}px; inline-size: {outer.left + outer.width - inner.left - inner.width}px; block-size: {inner.height}px"

	# The chip, above or below the element depending which stage edge it is nearest, and never
	# off the left of the stage — the one direction a long component name can push it.
	def chipStyle at
		const left = Math.max(0, at.margin.left)
		if at.side == 'top'
			"inset-block-end: {Math.max(0, $stage.clientHeight - at.margin.top)}px; inset-inline-start: {left}px"
		else
			"inset-block-start: {at.margin.top + at.margin.height}px; inset-inline-start: {left}px"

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
					# The two inspection aids. `aria-pressed` rather than a label that changes, so a
					# screen reader hears one name and its state instead of two different buttons.
					# Two notes, both learned here:
					#
					# `ariaPressed`, not `aria-pressed`: on a component tag a dashed attribute compiles
					# to a property assignment and never reaches the DOM. Button declares the camelCase
					# name and passes it through to the real <button>. See COMPONENT_NOTES.md.
					#
					# And the pressed look is Spectrum's filled treatment rather than CSS of our own.
					# An outline button is transparent until hover by design, and overriding that from
					# docs.css means outranking `.spectrum-Button--secondary.spectrum-Button--outline`
					# — a fight the design system should win. Switching the prop asks for the state
					# Spectrum already draws.
					<Button.docs-Stage-tool
						variant='secondary'
						treatment=(app.tools.outline ? 'fill' : 'outline')
						icon='ViewGrid'
						ariaPressed=(app.tools.outline ? 'true' : 'false')
						@click=app.tools.toggleOutline!
					> t('docPage.tools.outline')
					<Button.docs-Stage-tool
						variant='secondary'
						treatment=(app.tools.measure ? 'fill' : 'outline')
						icon='Ruler'
						ariaPressed=(app.tools.measure ? 'true' : 'false')
						@click=app.tools.toggleMeasure!
					> t('docPage.tools.measure')
					<Button variant='secondary' treatment='outline' icon='Link' @click=copy(globalThis.location.href, 'link')>
						copied == 'link' ? t('docPage.linkCopied') : t('docPage.copyLink')
					<Button variant='secondary' treatment='outline' @click=playground.reset!> t('docPage.reset')
				<div$stage.docs-Stage-canvas.docs-Stage-canvas--{stageBackground}
					.docs-Stage-canvas--outlined=app.tools.outline
					style=(vision == 'none' ? '' : "filter: url(#docs-vision-{vision})")
					@pointermove=stageMove(e)
					@pointerleave=stageLeave!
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
						<div.docs-Stage-probe aria-hidden='true' inert=yes>
							<{Preview} values=inPageLanguage(spec, openedValues) styleText=styleText change=(do(key, value) yes)>

				# The box model, drawn over the stage rather than inside the canvas: the canvas can
				# carry a vision filter, which would both recolour these numbers and make the canvas
				# the containing block for anything positioned inside it. A sibling avoids both.
				if box
					<div.docs-Stage-overlay aria-hidden='true'>
						# Outermost ring first, so each box draws over the one around it.
						if anyEdge(box.margins)
							<div.docs-Measure.docs-Measure--margin style=boxStyle(box.margin)>
						<div.docs-Measure.docs-Measure--border style=boxStyle(box.border)>
						if anyEdge(box.paddings)
							<div.docs-Measure.docs-Measure--padding style=boxStyle(box.padding)>
						<div.docs-Measure.docs-Measure--content style=boxStyle(box.content)>
						# Each non-zero margin and padding value against the edge it belongs to.
						for side in ['top', 'right', 'bottom', 'left']
							if box.margins[side]
								<span.docs-Measure-edge.docs-Measure-edge--margin
									style=edgeStyle(box.margin, box.border, side)
								> box.margins[side]
							if box.paddings[side]
								<span.docs-Measure-edge.docs-Measure-edge--padding
									style=edgeStyle(box.border, box.content, side)
								> box.paddings[side]
						<span.docs-Measure-chip.docs-Measure-chip--{box.side}
							.is-component=(box.componentId isnt null)
							style=chipStyle(box)
						>
							<span.docs-Measure-name> box.name
							<span.docs-Measure-size> "{box.width} × {box.height}"

				# Said once per element rather than on every pointer move, so a screen reader is
				# told what is being measured without being read a stream of numbers.
				<VisuallyHidden role='status' aria-live='polite'>
					if box
						if app.tools.up > 0
							t('docPage.tools.parent', name: box.name, depth: app.tools.up)
						else
							t('docPage.tools.reading', name: box.name, width: box.width, height: box.height)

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

reactive(DocPage)
