import { reactive } from 'simba/store-tag'
import { docIds } from '../registry'
import { loadComponent, loadedComponent } from '../component-loader'
import { createPlayground } from '../playground'
import { CodeBlock } from '../code-block'
import { Button } from 'simba/button'
import { Link } from 'simba/link'
import { ActionGroup } from 'simba/action-group'
import { ActionButton } from 'simba/action-button'
import { t } from '../../i18n/index'
import { inPageLanguage } from '../page-words'

# One component, every preset at once: a labelled stage each, so a whole component's range is
# on screen together. No interaction, by design — this view is for comparing, and the card
# above it is for trying things.
tag PresetGrid
	prop spec
	prop preview
	#presets = null

	# Each preset's full values, taken from one throwaway playground: a preset usually names a
	# couple of properties and the rest come from the defaults, so the values have to be merged
	# the same way the interactive card merges them.
	get presets
		return #presets if #presets
		const playground = createPlayground(spec)
		const list = (spec.presets or []).map do(preset)
			playground.applyPreset(preset.id)
			{ id: preset.id, name: preset.name, values: Object.assign({}, playground.valueMap), stage: playground.stage }
		# a component with no presets still gets one cell, showing its defaults
		unless list.length
			list.push({ id: 'default', name: t('preview.default'), values: Object.assign({}, playground.valueMap), stage: playground.stage })
		#presets = list

	def render
		const Preview = preview
		<self.docs-PresetGrid>
			<h2.docs-H3> <Link href="/components/{spec.id}" quiet> spec.name
			<p.docs-Help> spec.description
			<div.docs-PresetGrid-items>
				for preset in presets
					<figure.docs-PresetCell key=preset.id>
						<div.docs-Stage-canvas.docs-Stage-canvas--{preset.stage}.docs-PresetCell-stage>
							if Preview
								<{Preview} values=preset.values styleText=''>
						<figcaption.docs-PresetCell-label> preset.name

# One component: its preview, its presets as one-click chips, and its code.
tag PreviewCard
	prop spec
	prop preview
	playground = null
	showCode = no

	def initPlayground
		playground = createPlayground(spec)
		playground.applyPreset(spec.presets[0].id) if spec.presets and spec.presets.length

	def mount
		initPlayground! unless playground

	def render
		initPlayground! unless playground
		const Preview = preview
		<self.docs-PreviewCard>
			<header.docs-PreviewCard-head>
				<h2.docs-H3> <Link href="/components/{spec.id}" quiet> spec.name
				# a show/hide toggle: aria-expanded/-controls go to the real button
				<Button variant='secondary' size='S' treatment=(showCode ? 'fill' : 'outline') icon='Code'
					aria-expanded=(showCode ? 'true' : 'false')
					aria-controls="preview-code-{spec.id}"
					@click=(showCode = !showCode)
				> showCode ? t('preview.hideCode') : t('preview.code')
			<p.docs-Help> spec.description
			<div.docs-Stage-canvas.docs-Stage-canvas--{playground.stage}.docs-PreviewCard-stage>
				if Preview
					<{Preview} values=inPageLanguage(spec, playground.valueMap) styleText=''>
			if spec.presets and spec.presets.length > 1
				# one of them is on at a time: a group of buttons, the pressed one selected
				<ActionGroup.docs-PreviewCard-presets role='group' size='S' label=t("preview.presets", name: spec.name)>
					for p in spec.presets
						<ActionButton
							size='S'
							label=p.name
							selected=(playground.preset == p.id)
							@click=playground.applyPreset(p.id)
						>
			<div id="preview-code-{spec.id}">
				if showCode
					<CodeBlock title="{spec.name}.imba" code=playground.code>

const VIEWS = ['cards', 'presets']

# Every documented component on one page, in one of two views: a card each to play with, or
# every preset of every component at once. The view is in the URL, so a link can open either.
# Each component's code is fetched when the page opens and appears as soon as it is there, so
# one slow or missing chunk doesn't keep the others off the page.
export tag PreviewPage
	#loading = null
	view = 'cards'

	def mount
		const asked = new URLSearchParams(globalThis.location.search).get('view')
		view = asked if VIEWS.indexOf(asked) >= 0

	# the labels are looked up by name, not built from it, so every t() key stays greppable
	def viewLabel name
		name == 'presets' ? t("preview.viewPresets") : t("preview.viewCards")

	def show next
		return if view == next
		view = next
		const url = new URL(globalThis.location.href)
		if next == VIEWS[0] then url.searchParams.delete('view') else url.searchParams.set('view', next)
		globalThis.history.replaceState(null, '', url.pathname + url.search)

	def render
		#loading ||= docIds.map do(id)
			loadComponent(id).then((do imba.commit!), do imba.commit!)
		<self.docs-PreviewPage>
			<h1.docs-H1> t("guides.preview")
			<p.docs-DocPage-description>
				t("preview.description")
			<ActionGroup.docs-PreviewPage-views role='group' size='S' label=t("preview.view")>
				for name in VIEWS
					<ActionButton
						size='S'
						label=viewLabel(name)
						selected=(view == name)
						@click=show(name)
					>
			# the two views are separate branches, not one keyed loop: sharing the loop let Imba
			# reuse a card's cached tag where a grid belonged
			if view == 'presets'
				<div.docs-PreviewGrid.docs-PreviewGrid--presets>
					for id in docIds
						const loaded = loadedComponent(id)
						if loaded
							<PresetGrid key="presets-{id}" spec=loaded.spec preview=loaded.preview>
			else
				<div.docs-PreviewGrid>
					for id in docIds
						const loaded = loadedComponent(id)
						if loaded
							<PreviewCard key="card-{id}" spec=loaded.spec preview=loaded.preview>

# Each card reads its own playground in the render; `reactive` redraws it when that changes.
reactive(PreviewCard)
