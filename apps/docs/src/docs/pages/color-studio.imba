import { onSnapshot } from 'mobx-state-tree'
import tinycolor from 'tinycolor2'
import { createColorStudio, PALETTE_STORAGE_KEY } from './color-studio.store'
import { FORMATS, nearestColors, readableOn } from '../color-tools'
import { collectVariables, isScaleColorToken } from '../css-vars'
import { themeOverrides } from '../theme-overrides.store'
import { ThemePanel } from '../theme-panel'
import { UsedBy } from '../used-by'
import { theme } from 'simba/theme'
import { Button } from 'simba/button'
import { Icon } from 'simba/icon'
import { ColorArea, createColorAreaStore } from 'simba/color-area'
import { ColorSlider, createColorSliderStore } from 'simba/color-slider'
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
	<self.docs-Swatches>
		for color in colors
			<button.docs-Swatch
				type='button'
				title=t("colorStudio.addColor", color: studio.formatOf(color))
				aria-label=t("colorStudio.addColor", color: studio.formatOf(color))
				.is-saved=studio.inPalette(color)
				@click=studio.add(color)
			> <span style="background: {color}">

# Pick colors, see their harmonies, collect a palette, and match them to Spectrum tokens.
export tag ColorStudioPage
	studio = createColorStudio!
	# The library's own controls do the picking. The studio store stays the page's single
	# source of truth — a color can also arrive by typing, by a swatch or out of an image —
	# so these three follow it, and hand what they pick straight back.
	area = createColorAreaStore({ size: '100%' })
	hueTrack = createColorSliderStore({ channel: 'hue', length: '100%' })
	alphaTrack = createColorSliderStore({ channel: 'alpha', length: '100%' })
	tokens = []
	copied = null
	draggingFile = no
	#off = []
	#timer = null
	#names = null

	# studio → the three controls. Called on mount and from the snapshot listener below, so a
	# color typed into the field or lifted from an image moves them too.
	def syncPickers
		const { h, s, v } = studio.hsv
		area.update({ hue: h, x: s, y: v, alpha: studio.alpha })
		hueTrack.update({ hue: h, x: s, y: v, alpha: 1 })
		alphaTrack.update({ hue: h, x: s, y: v, alpha: studio.alpha })

	# the three controls → studio
	def pickFromArea
		studio.setHsv(area.hue, area.x, area.y)

	def pickHue
		studio.setHue(hueTrack.hue)

	def pickAlpha
		studio.setAlpha(alphaTrack.alpha)

	def mount
		readTokens!
		syncPickers!
		#off.push onSnapshot(studio) do(snapshot)
			try
				globalThis.localStorage.setItem(PALETTE_STORAGE_KEY, JSON.stringify(snapshot.palette))
			catch
				null
			syncPickers!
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

	<self.docs-Studio>
		<h1.docs-H1> t("guides.colors")
		<p.docs-DocPage-description>
			t("colorStudio.description")

		<div.docs-Studio-grid>
			<section.docs-Panel-card aria-label=t('colorStudio.picker')>
				<h2.docs-H2> t("colorStudio.pick")
				<div.docs-Studio-area>
					<ColorArea store=area @input=pickFromArea @change=pickFromArea>
				<div.docs-Field>
					<span.docs-Field-label> t("colorStudio.hue", value: studio.hue)
					<ColorSlider store=hueTrack @input=pickHue @change=pickHue>
				<div.docs-Field>
					<span.docs-Field-label> t("colorStudio.opacity", value: Math.round(studio.alpha * 100))
					<ColorSlider store=alphaTrack @input=pickAlpha @change=pickAlpha>
				<div.docs-Studio-current style="background: {studio.color}; color: {readableOn(studio.color)}">
					<input.docs-Studio-text
						.is-invalid=studio.draftInvalid
						aria-label=t('colorStudio.value')
						ariaInvalid=(studio.draftInvalid ? 'true' : null)
						value=studio.text
						@input=studio.type(e.target.value)
						@blur=studio.finishTyping!
						@keydown.enter=studio.finishTyping!
					>
					if studio.draftInvalid
						<span.docs-Studio-invalid> t("colorStudio.invalid")
				<div.docs-Segmented role='group' aria-label=t('colorStudio.format')>
					for f in FORMATS
						<button.docs-Segmented-item
							type='button'
							aria-pressed=(studio.format == f ? 'true' : 'false')
							.is-selected=(studio.format == f)
							@click=studio.setFormat(f)
						> f
				<div.docs-Studio-actions>
					<Button icon='Add' @click=studio.add(studio.color)> t("colorStudio.add")
					<Button variant='secondary' treatment='outline' icon='Copy' @click=copy(studio.formatted, 'color')>
						copied == 'color' ? t('colorStudio.copied') : t('colorStudio.copy')

			<section.docs-Panel-card aria-label=t('colorStudio.harmoniesTitle')>
				<h2.docs-H2> t("colorStudio.harmoniesTitle")
				for h in HARMONIES
					<div.docs-Studio-harmony>
						<div.docs-Studio-harmonyHead>
							<h3.docs-H4> t("colorStudio.harmonies.{h.key}")
							for key in h.counts
								<label.docs-Field.docs-Field--inline>
									<span.docs-Field-label> t("colorStudio.counts.{key}")
									<input.docs-Input.docs-Input--number
										type='number' min=1 max=60
										value=studio[key]
										@change=studio.setCount(key, e.target.valueAsNumber)
									>
						<SwatchRow colors=studio.harmonies[h.key] studio=studio>

			<section.docs-Panel-card aria-label=t('colorStudio.tokensAndImage')>
				<h2.docs-H2> t("colorStudio.nearest")
				<p.docs-Help> t("colorStudio.nearestHelp")
				<ul.docs-Studio-tokens>
					for token in nearest
						# the two buttons are siblings: one inside the other would be invalid markup
						<li.docs-Studio-tokenRow>
							<button.docs-Studio-token type='button' @click=copy("var({token.name})", token.name)>
								<span.docs-Swatch.docs-Swatch--static> <span style="background: {token.color}">
								<span.docs-Studio-tokenName>
									copied == token.name ? t('colorStudio.copiedVar') : token.name
							# Under the row, not inside the copy button: its heading is a button of
							# its own, and a button can't hold another one.
							<UsedBy.docs-Studio-tokenUsers name=token.name collapsible headingLevel=3>
							<button.docs-Studio-tokenSet
								type='button'
								aria-label=t("themeStudio.setToken", name: token.name)
								title=t("themeStudio.setToken", name: token.name)
								@click=themeOverrides.set(token.name, studio.formatted)
							> <Icon name='ColorFill' size='S'>
				<h2.docs-H2> t("colorStudio.fromImage")
				<label.docs-Drop
					.is-dragging=draggingFile
					@dragover.prevent=(draggingFile = yes)
					@dragleave=(draggingFile = no)
					@drop.prevent=drop
				>
					<input.docs-Drop-input type='file' accept='image/*' @change=readImage(e.target.files[0])>
					if studio.imageUrl
						<img.docs-Drop-image src=studio.imageUrl alt=t('colorStudio.imageAlt')>
					else
						<Icon name='Image' size='L'>
						<span> t("colorStudio.drop")
				if studio.imageUrl
					<SwatchRow colors=studio.imageColors studio=studio>
					<div.docs-Studio-actions>
						# adds the colors the palette doesn't have yet; off when it has them all,
						# or while the image is still being read
						<Button
							icon='Add'
							disabled=(studio.missingFrom(studio.imageColors) == 0)
							@click=studio.addAll(studio.imageColors)
						>
							if studio.missingFrom(studio.imageColors)
								t("colorStudio.addAllFromImage", count: studio.missingFrom(studio.imageColors))
							else
								t("colorStudio.allInPalette")
						<Button variant='secondary' treatment='outline' icon='Close' @click=studio.clearImage!> t("colorStudio.removeImage")


		<section.docs-Panel-card.docs-Studio-palette aria-label=t('colorStudio.paletteTitle')>
			<div.docs-Studio-paletteHead>
				<h2.docs-H2> t("colorStudio.palette", count: studio.palette.length)
				if studio.palette.length
					<Button variant='secondary' treatment='outline' icon='Copy' @click=copy(studio.paletteText, 'palette')>
						copied == 'palette' ? t('colorStudio.copied') : t('colorStudio.copyList')
					<Button variant='secondary' treatment='outline' icon='Code' @click=copy(studio.paletteCss, 'css')>
						copied == 'css' ? t('colorStudio.copied') : t('colorStudio.copyCss')
					<Button variant='danger' treatment='outline' icon='Delete' @click=studio.clearPalette!> t("colorStudio.clear")
			if studio.palette.length
				<ul.docs-Studio-paletteList>
					for color in studio.palette
						<li.docs-Studio-paletteItem>
							<button.docs-Swatch.docs-Swatch--large type='button' title=t("colorStudio.editTitle") aria-label=t("colorStudio.edit", color: studio.formatOf(color)) @click=studio.setColor(color)>
								<span style="background: {color}">
							<code> studio.formatOf(color)
							<button.spectrum-IconButton type='button' aria-label=t("colorStudio.remove", color: studio.formatOf(color)) @click=studio.remove(color)>
								<Icon name='Close' size='S'>
			else
				<p.docs-Help> t("colorStudio.empty")

		<ThemePanel studio=studio names=tokenNames>
