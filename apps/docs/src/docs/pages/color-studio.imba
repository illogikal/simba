import { onSnapshot } from 'mobx-state-tree'
import tinycolor from 'tinycolor2'
import { createColorStudio } from './color-studio.store'
import { FORMATS, nearestColors, readableOn } from '../color-tools'
import { collectVariables, isScaleColorToken } from '../css-vars'
import { themeOverrides } from '../theme-overrides.store'
import { ThemePanel } from '../theme-panel'
import { UsedBy } from '../used-by'
import { theme } from 'simba/theme'
import { Button } from 'simba/button'
import { Icon } from 'simba/icon'
import { Swatch } from 'simba/swatch'
import { reactive } from 'simba/store-tag'
import { ActionGroup } from 'simba/action-group'
import { ActionButton } from 'simba/action-button'
import { CloseButton } from 'simba/close-button'
import { Stepper } from 'simba/stepper'
import { TextField } from 'simba/text-field'
import { DropZone, createDropZoneStore } from 'simba/drop-zone'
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
			# simba's Swatch, a button of its own; selected while the palette holds the color
			<Swatch.docs-Swatch
				color=color
				size='M'
				label=t("colorStudio.addColor", color: studio.formatOf(color))
				selected=studio.inPalette(color)
				@click=studio.add(color)
			>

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
	# the image zone's own store, so "Remove image" can empty it too
	imageZone = createDropZoneStore!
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
		# No localStorage write here any more: the palette is `app.colors`, and the app store keeps
		# it saved under the same key this page used to write to. What is left is the page's own
		# business — keeping the three pickers in step with the color.
		#off.push onSnapshot(studio) do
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

	def removeImage
		studio.clearImage!
		imageZone.clear!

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
					# typed in any form CSS takes; the color follows as it is typed, and the text is
					# written back in the chosen format when the field is left or Enter is pressed
					<TextField.docs-Studio-text
						ariaLabel=t('colorStudio.value')
						value=studio.text
						validation=(studio.draftInvalid ? 'invalid' : 'neutral')
						clearable=no
						fullWidth=yes
						@input=(studio.type(e.detail.value) if e.detail)
						@change=(studio.finishTyping! if e.detail)
						@keydown.enter=studio.finishTyping!
					>
					if studio.draftInvalid
						<span.docs-Studio-invalid> t("colorStudio.invalid")
				<ActionGroup.docs-Studio-formats role='group' compact=yes label=t('colorStudio.format')>
					for f in FORMATS
						<ActionButton label=f selected=(studio.format == f) @click=studio.setFormat(f)>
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
								<Stepper.docs-Studio-count
									label=t("colorStudio.counts.{key}")
									size='S'
									min=1
									max=60
									value=studio[key]
									@change=(studio.setCount(key, e.detail.value) if e.detail)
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
							<ActionButton.docs-Studio-tokenSet
								quiet=yes
								size='S'
								icon='ColorFill'
								hideLabel=yes
								label=t("themeStudio.setToken", name: token.name)
								@click=themeOverrides.set(token.name, studio.formatted)
							>
				<h2.docs-H2> t("colorStudio.fromImage")
				# simba's DropZone: a file dropped or picked; the picture it shows is the page's own
				<DropZone.docs-Studio-drop
					store=imageZone
					accept='image/*'
					heading=t("colorStudio.drop")
					preview=(studio.imageUrl or '')
					previewLabel=t('colorStudio.imageAlt')
					@change=(readImage(e.detail.added[0]) if e.detail and e.detail.added and e.detail.added.length)
					@clear=studio.clearImage!
				>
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
						<Button variant='secondary' treatment='outline' icon='Close' @click=removeImage!> t("colorStudio.removeImage")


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
							<Swatch.docs-Swatch.docs-Swatch--large color=color size='L' label=t("colorStudio.edit", color: studio.formatOf(color)) @click=studio.setColor(color)>
							<code> studio.formatOf(color)
							<CloseButton.docs-Studio-paletteRemove size='S' label=t("colorStudio.remove", color: studio.formatOf(color)) @click=studio.remove(color)>
			else
				<p.docs-Help> t("colorStudio.empty")

		<ThemePanel studio=studio names=tokenNames>

# The palette now lives on the app store, in a tree of its own, so `onSnapshot(studio)` no longer
# hears it change. Reactive instead: it re-renders on any observable this page reads, whichever
# store it belongs to.
reactive(ColorStudioPage)
