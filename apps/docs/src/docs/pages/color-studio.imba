import { onSnapshot } from 'mobx-state-tree'
import tinycolor from 'tinycolor2'
import { createColorStudio, PALETTE_STORAGE_KEY } from './color-studio.store'
import { FORMATS, nearestColors, readableOn } from '../color-tools'
import { collectVariables, isScaleColorToken } from '../css-vars'
import { themeOverrides } from '../theme-overrides.store'
import { exportCss, exportImba, OVERRIDE_SCOPES } from '../theme-overrides'
import { CodeBlock } from '../code-block'
import { theme } from 'simba/theme'
import { Button } from 'simba/button'
import { Icon } from 'simba/icon'
import { t } from '../../i18n/index'

# labels: t("colorStudio.harmonies.<key>"), t("colorStudio.counts.<count key>")
const HARMONIES = [
	{ key: 'analogous', counts: ['analogousResults', 'analogousSlices'] }
	{ key: 'monochrome', counts: ['monochromeResults'] }
	{ key: 'splitComplement', counts: [] }
	{ key: 'triad', counts: [] }
	{ key: 'tetrad', counts: [] }
	{ key: 'complement', counts: [] }
]

# A row of clickable color swatches. Clicking one adds it to the palette.
tag SwatchRow
	prop colors = []
	prop studio
	<self.isn-Swatches>
		for color in colors
			<button.isn-Swatch
				type='button'
				title=t("colorStudio.addColor", color: studio.formatOf(color))
				aria-label=t("colorStudio.addColor", color: studio.formatOf(color))
				.is-saved=studio.inPalette(color)
				@click=studio.add(color)
			> <span style="background: {color}">

# The theme panel: give Spectrum variables new values, see them on the page as you go, and
# take the set away as one file.
tag ThemePanel
	prop studio
	prop names = []
	prop onCopy
	prop copied = null
	# The overrides are read straight from the singleton, with no `theme` field of our own:
	# this module imports `theme` from simba/theme, and inside a method that import shadows a
	# field of the same name — the calls went to the wrong store, silently.
	draftName = ''
	draftValue = ''
	draftScope = 'all'
	format = 'imba'
	#off = null

	def mount
		#off = onSnapshot(themeOverrides) do imba.commit!
		draftValue = studio.formatted
		# `list` is read-only on an input element, so Imba can't set it as a property
		$variable.setAttribute('list', 'isn-theme-vars')

	def unmount
		#off..call!

	get fileStem
		(themeOverrides.name or 'theme').toLowerCase!.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') or 'theme'

	get fileName
		format == 'imba' ? "{fileStem}.styles.imba" : "{fileStem}.css"

	get fileText
		format == 'imba' ? exportImba(themeOverrides.list, new Date, fileStem) : exportCss(themeOverrides.list)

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
		<self.isn-Panel-card.isn-Theme aria-label=t('themeStudio.title')>
			<h2.isn-H2> t("themeStudio.title")
			<p.isn-Help> t("themeStudio.help")

			<div.isn-Theme-form>
				<label.isn-Field>
					<span.isn-Field-label> t("themeStudio.variable")
					<input$variable.isn-Input
						placeholder='--spectrum-accent-color-900'
						value=draftName
						@input=(self.draftName = e.target.value)
						@keydown.enter=add!
					>
				<datalist id='isn-theme-vars'>
					for name in names
						<option value=name>
				<label.isn-Field>
					<span.isn-Field-label> t("themeStudio.value")
					<input.isn-Input value=draftValue @input=(self.draftValue = e.target.value) @keydown.enter=add!>
				<label.isn-Field>
					<span.isn-Field-label> t("themeStudio.scope")
					<select.isn-Select value=draftScope @change=(self.draftScope = e.target.value)>
						for scope in OVERRIDE_SCOPES
							<option value=scope> t("themeStudio.scopes.{scope}")
				<div.isn-Theme-formActions>
					<Button size='S' variant='secondary' treatment='outline' @click=(self.draftValue = studio.formatted)> t("themeStudio.useCurrent")
					<Button size='S' icon='Add' disabled=(not draftName.trim!) @click=add!> t("themeStudio.add")

			if themeOverrides.count
				<ul.isn-Theme-list>
					for item, index in themeOverrides.list
						<li.isn-Theme-item key="{item.scope}-{item.name}">
							<span.isn-Swatch.isn-Swatch--static> <span style="background: {item.value}">
							<code.isn-Theme-name> item.name
							<span.isn-Theme-value> item.value
							<span.isn-Theme-scope> t("themeStudio.scopes.{item.scope}")
							<button.isn-IconButton
								type='button'
								aria-label=t("themeStudio.remove", name: item.name)
								@click=themeOverrides.removeAt(index)
							> <Icon name='Close' size='S'>
			else
				<p.isn-Help> t("themeStudio.empty")

			<div.isn-Theme-export>
				<label.isn-Field>
					<span.isn-Field-label> t("themeStudio.name")
					<input.isn-Input value=themeOverrides.name @change=themeOverrides.rename(e.target.value)>
				<div.isn-Segmented role='group' aria-label=t('themeStudio.format')>
					for f in ['imba', 'css']
						<button.isn-Segmented-item
							type='button'
							aria-pressed=(format == f ? 'true' : 'false')
							.is-selected=(format == f)
							@click=(self.format = f)
						> f == 'imba' ? t('themeStudio.formatImba') : t('themeStudio.formatCss')
				<div.isn-Theme-exportActions>
					<Button size='S' icon='Download' disabled=(not themeOverrides.count) @click=download!> t("themeStudio.download")
					<Button size='S' variant='secondary' treatment='outline' icon='Copy' disabled=(not themeOverrides.count) @click=onCopy(fileText, 'theme')>
						copied == 'theme' ? t('colorStudio.copied') : t('colorStudio.copy')
					<Button size='S' variant='danger' treatment='outline' icon='Delete' disabled=(not themeOverrides.count) @click=themeOverrides.clear!> t("themeStudio.clear")
			if themeOverrides.count
				# no `language`: the file name says which it is
				<CodeBlock title=fileName code=fileText>

# The saturation/brightness square: drag, click or use the arrow keys.
tag StudioColorArea
	prop studio
	#dragging = no

	def pick e
		const box = self.getBoundingClientRect!
		const s = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width))
		const v = Math.min(1, Math.max(0, 1 - (e.clientY - box.top) / box.height))
		studio.setHsv(studio.hsv.h, s, v)

	def down e
		#dragging = yes
		self.setPointerCapture(e.pointerId)
		pick(e)

	def move e
		pick(e) if #dragging

	def up e
		#dragging = no

	def key e
		const step = e.shiftKey ? 0.1 : 0.01
		const { h, s, v } = studio.hsv
		const moves = {
			ArrowLeft: [s - step, v]
			ArrowRight: [s + step, v]
			ArrowUp: [s, v + step]
			ArrowDown: [s, v - step]
		}
		const next = moves[e.key]
		return unless next
		e.preventDefault!
		studio.setHsv(h, next[0], next[1])

	<self.isn-ColorArea
		style="background-color: {studio.hueColor}"
		tabIndex=0
		role='slider'
		aria-label=t('colorStudio.area')
		aria-valuetext=t("colorStudio.areaValue", saturation: Math.round(studio.hsv.s * 100), brightness: Math.round(studio.hsv.v * 100))
		@pointerdown=down
		@pointermove=move
		@pointerup=up
		@keydown=key
	>
		<span.isn-ColorArea-handle
			style="left: {studio.hsv.s * 100}%; top: {(1 - studio.hsv.v) * 100}%; background: {studio.opaque}"
		>

# Pick colors, see their harmonies, collect a palette, and match them to Spectrum tokens.
export tag ColorStudioPage
	studio = createColorStudio!
	tokens = []
	copied = null
	draggingFile = no
	#off = []
	#timer = null
	#names = null

	def mount
		readTokens!
		#off.push onSnapshot(studio) do(snapshot)
			try
				globalThis.localStorage.setItem(PALETTE_STORAGE_KEY, JSON.stringify(snapshot.palette))
			catch
				null
			imba.commit!
		#off.push theme.subscribe do
			globalThis.requestAnimationFrame do
				readTokens!
				imba.commit!

	def unmount
		for off in #off
			off!
		#off = []
		globalThis.URL.revokeObjectURL(studio.imageUrl) if studio.imageUrl

	# Spectrum color tokens with their value in the current theme.
	def readTokens
		const styles = globalThis.getComputedStyle(globalThis.document.documentElement)
		const names = new Set(collectVariables(globalThis.document.styleSheets).map(do $1.name).filter(do isScaleColorToken($1)))
		const out = []
		for name of names
			const value = styles.getPropertyValue(name).trim!
			out.push({ name, color: value }) if value and tinycolor(value).isValid!
		tokens = out

	get nearest
		nearestColors(studio.color, tokens, 4)

	# every variable the page declares, for the theme panel's suggestions
	get tokenNames
		#names ||= collectVariables(globalThis.document.styleSheets).map(do $1.name).sort!
		#names

	def copy text, what
		try
			await globalThis.navigator.clipboard.writeText(text)
			copied = what
		catch
			copied = null
		globalThis.clearTimeout(#timer)
		#timer = globalThis.setTimeout((do
			copied = null
			imba.commit!
		), 1500)
		imba.commit!

	def readImage file
		return unless file and file.type.startsWith('image/')
		globalThis.URL.revokeObjectURL(studio.imageUrl) if studio.imageUrl
		const url = globalThis.URL.createObjectURL(file)
		studio.setImage(url, [])
		try
			const { Vibrant } = await import('node-vibrant/browser')
			const palette = await Vibrant.from(url).getPalette!
			const colors = Object.values(palette).filter(Boolean).map(do $1.hex)
			studio.setImage(url, colors)
		catch e
			console.warn 'Could not read colors from the image', e

	def drop e
		draggingFile = no
		readImage(e.dataTransfer.files[0])

	<self.isn-Studio>
		<h1.isn-H1> t("guides.colors")
		<p.isn-DocPage-description>
			t("colorStudio.description")

		<div.isn-Studio-grid>
			<section.isn-Panel-card aria-label=t('colorStudio.picker')>
				<h2.isn-H2> t("colorStudio.pick")
				<StudioColorArea studio=studio>
				<label.isn-Field>
					<span.isn-Field-label> t("colorStudio.hue", value: studio.hue)
					<input.isn-Range.isn-Range--hue type='range' min=0 max=360 value=studio.hue @input=studio.setHue(e.target.valueAsNumber)>
				<label.isn-Field>
					<span.isn-Field-label> t("colorStudio.opacity", value: Math.round(studio.alpha * 100))
					<input.isn-Range.isn-Range--alpha
						type='range' min=0 max=100 value=Math.round(studio.alpha * 100)
						style="--isn-alpha-color: {studio.opaque}"
						@input=studio.setAlpha(e.target.valueAsNumber / 100)
					>
				<div.isn-Studio-current style="background: {studio.color}; color: {readableOn(studio.color)}">
					<input.isn-Studio-text
						.is-invalid=studio.draftInvalid
						aria-label=t('colorStudio.value')
						ariaInvalid=(studio.draftInvalid ? 'true' : null)
						value=studio.text
						@input=studio.type(e.target.value)
						@blur=studio.finishTyping!
						@keydown.enter=studio.finishTyping!
					>
					if studio.draftInvalid
						<span.isn-Studio-invalid> t("colorStudio.invalid")
				<div.isn-Segmented role='group' aria-label=t('colorStudio.format')>
					for f in FORMATS
						<button.isn-Segmented-item
							type='button'
							aria-pressed=(studio.format == f ? 'true' : 'false')
							.is-selected=(studio.format == f)
							@click=studio.setFormat(f)
						> f
				<div.isn-Studio-actions>
					<Button size='S' icon='Add' @click=studio.add(studio.color)> t("colorStudio.add")
					<Button size='S' variant='secondary' treatment='outline' icon='Copy' @click=copy(studio.formatted, 'color')>
						copied == 'color' ? t('colorStudio.copied') : t('colorStudio.copy')

			<section.isn-Panel-card aria-label=t('colorStudio.harmoniesTitle')>
				<h2.isn-H2> t("colorStudio.harmoniesTitle")
				for h in HARMONIES
					<div.isn-Studio-harmony>
						<div.isn-Studio-harmonyHead>
							<h3.isn-H4> t("colorStudio.harmonies.{h.key}")
							for key in h.counts
								<label.isn-Field.isn-Field--inline>
									<span.isn-Field-label> t("colorStudio.counts.{key}")
									<input.isn-Input.isn-Input--number
										type='number' min=1 max=60
										value=studio[key]
										@change=studio.setCount(key, e.target.valueAsNumber)
									>
						<SwatchRow colors=studio.harmonies[h.key] studio=studio>

			<section.isn-Panel-card aria-label=t('colorStudio.tokensAndImage')>
				<h2.isn-H2> t("colorStudio.nearest")
				<p.isn-Help> t("colorStudio.nearestHelp")
				<ul.isn-Studio-tokens>
					for token in nearest
						# the two buttons are siblings: one inside the other would be invalid markup
						<li.isn-Studio-tokenRow>
							<button.isn-Studio-token type='button' @click=copy("var({token.name})", token.name)>
								<span.isn-Swatch.isn-Swatch--static> <span style="background: {token.color}">
								<span.isn-Studio-tokenName> copied == token.name ? t('colorStudio.copiedVar') : token.name
							<button.isn-Studio-tokenSet
								type='button'
								aria-label=t("themeStudio.setToken", name: token.name)
								title=t("themeStudio.setToken", name: token.name)
								@click=themeOverrides.set(token.name, studio.formatted)
							> <Icon name='ColorFill' size='S'>
				<h2.isn-H2> t("colorStudio.fromImage")
				<label.isn-Drop
					.is-dragging=draggingFile
					@dragover.prevent=(draggingFile = yes)
					@dragleave=(draggingFile = no)
					@drop.prevent=drop
				>
					<input.isn-Drop-input type='file' accept='image/*' @change=readImage(e.target.files[0])>
					if studio.imageUrl
						<img.isn-Drop-image src=studio.imageUrl alt=t('colorStudio.imageAlt')>
					else
						<Icon name='Image' size='L'>
						<span> t("colorStudio.drop")
				if studio.imageUrl
					<SwatchRow colors=studio.imageColors studio=studio>
					<Button size='S' variant='secondary' treatment='outline' icon='Close' @click=studio.clearImage!> t("colorStudio.removeImage")

		<ThemePanel studio=studio names=tokenNames onCopy=copy copied=copied>

		<section.isn-Panel-card.isn-Studio-palette aria-label=t('colorStudio.paletteTitle')>
			<div.isn-Studio-paletteHead>
				<h2.isn-H2> t("colorStudio.palette", count: studio.palette.length)
				if studio.palette.length
					<Button size='S' variant='secondary' treatment='outline' icon='Copy' @click=copy(studio.paletteText, 'palette')>
						copied == 'palette' ? t('colorStudio.copied') : t('colorStudio.copyList')
					<Button size='S' variant='secondary' treatment='outline' icon='Code' @click=copy(studio.paletteCss, 'css')>
						copied == 'css' ? t('colorStudio.copied') : t('colorStudio.copyCss')
					<Button size='S' variant='danger' treatment='outline' icon='Delete' @click=studio.clearPalette!> t("colorStudio.clear")
			if studio.palette.length
				<ul.isn-Studio-paletteList>
					for color in studio.palette
						<li.isn-Studio-paletteItem>
							<button.isn-Swatch.isn-Swatch--large type='button' title=t("colorStudio.editTitle") aria-label=t("colorStudio.edit", color: studio.formatOf(color)) @click=studio.setColor(color)>
								<span style="background: {color}">
							<code> studio.formatOf(color)
							<button.isn-IconButton type='button' aria-label=t("colorStudio.remove", color: studio.formatOf(color)) @click=studio.remove(color)>
								<Icon name='Close' size='S'>
			else
				<p.isn-Help> t("colorStudio.empty")
