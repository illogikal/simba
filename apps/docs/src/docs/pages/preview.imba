import { onSnapshot } from 'mobx-state-tree'
import { docs } from '../registry'
import { previews } from '../../components/previews.generated'
import { createPlayground } from '../playground'
import { CodeBlock } from '../code-block'
import { Button } from 'simba/button'
import { t } from '../../i18n/index'

# One component: its preview, its presets as one-click chips, and its code.
tag PreviewCard
	prop spec
	playground = null
	showCode = no
	#off = null

	def initPlayground
		playground = createPlayground(spec)
		playground.applyPreset(spec.presets[0].id) if spec.presets and spec.presets.length

	def mount
		initPlayground! unless playground
		#off = onSnapshot(playground) do imba.commit!

	def unmount
		#off..call!

	def render
		initPlayground! unless playground
		const Preview = previews[spec.id]
		<self.isn-PreviewCard>
			<header.isn-PreviewCard-head>
				<h2.isn-H3> <a route-to="/components/{spec.id}"> spec.name
				# a show/hide toggle: aria-expanded/-controls go to the real button
				<Button size='S' variant='secondary' treatment=(showCode ? 'fill' : 'outline') icon='Code'
					aria-expanded=(showCode ? 'true' : 'false')
					aria-controls="preview-code-{spec.id}"
					@click=(showCode = !showCode)
				> showCode ? t('preview.hideCode') : t('preview.code')
			<p.isn-Help> spec.description
			<div.isn-Stage-canvas.isn-Stage-canvas--{playground.stage}.isn-PreviewCard-stage>
				if Preview
					<{Preview} values=playground.valueMap styleText=''>
			if spec.presets and spec.presets.length > 1
				<div.isn-Chips role='group' aria-label=t("preview.presets", name: spec.name)>
					for p in spec.presets
						<button.isn-Chip
							type='button'
							aria-pressed=(playground.preset == p.id ? 'true' : 'false')
							.is-selected=(playground.preset == p.id)
							@click=playground.applyPreset(p.id)
						> p.name
			<div id="preview-code-{spec.id}">
				if showCode
					<CodeBlock title="{spec.name}.imba" code=playground.code>

# Every documented component on one page.
export tag PreviewPage
	<self.isn-PreviewPage>
		<h1.isn-H1> t("guides.preview")
		<p.isn-DocPage-description>
			t("preview.description")
		<div.isn-PreviewGrid>
			for spec in docs
				<PreviewCard key=spec.id spec=spec>
