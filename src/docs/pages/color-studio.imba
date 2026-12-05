import { onSnapshot } from 'mobx-state-tree'
import tinycolor from 'tinycolor2'
import { createColorStudio, PALETTE_STORAGE_KEY } from './color-studio.store'
import { FORMATS, nearestColors, readableOn } from '../color-tools'
import { collectVariables, isScaleColorToken } from '../css-vars'
import { theme } from '../../theme/theme-store'
import { Button } from '../../components/button/button'
import { Icon } from '../../components/icon/icon'

const HARMONIES = [
	{ key: 'analogous', label: 'Analogous', counts: [['analogous_results', 'Colors'], ['analogous_slices', 'Spread']] }
	{ key: 'monochrome', label: 'Monochrome', counts: [['monochrome_results', 'Colors']] }
	{ key: 'splitComplement', label: 'Split complement', counts: [] }
	{ key: 'triad', label: 'Triad', counts: [] }
	{ key: 'tetrad', label: 'Tetrad', counts: [] }
	{ key: 'complement', label: 'Complement', counts: [] }
]

# A row of clickable color swatches. Clicking one adds it to the palette.
tag SwatchRow
	prop colors = []
	prop studio
	<self.isn-Swatches>
		for color in colors
			<button.isn-Swatch
				type='button'
				title="Add {studio.format_of(color)} to the palette"
				aria-label="Add {studio.format_of(color)} to the palette"
				.is-saved=studio.in_palette(color)
				@click=studio.add(color)
			> <span style="background: {color}">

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
		style="background-color: {studio.hue_color}"
		tabIndex=0
		role='slider'
		aria-label='Saturation and brightness'
		aria-valuetext="saturation {Math.round(studio.hsv.s * 100)}%, brightness {Math.round(studio.hsv.v * 100)}%"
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
	dragging_file = no
	#off = []
	#timer = null

	def mount
		read_tokens!
		#off.push onSnapshot(studio) do(snapshot)
			try
				globalThis.localStorage.setItem(PALETTE_STORAGE_KEY, JSON.stringify(snapshot.palette))
			catch
				null
			imba.commit!
		#off.push theme.subscribe do
			globalThis.requestAnimationFrame do
				read_tokens!
				imba.commit!

	def unmount
		for off in #off
			off!
		#off = []
		globalThis.URL.revokeObjectURL(studio.image_url) if studio.image_url

	# Spectrum color tokens with their value in the current theme.
	def read_tokens
		const styles = globalThis.getComputedStyle(globalThis.document.documentElement)
		const names = new Set(collectVariables(globalThis.document.styleSheets).map(do $1.name).filter(do isScaleColorToken($1)))
		const out = []
		for name of names
			const value = styles.getPropertyValue(name).trim!
			out.push({ name, color: value }) if value and tinycolor(value).isValid!
		tokens = out

	get nearest
		nearestColors(studio.color, tokens, 4)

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

	def read_image file
		return unless file and file.type.startsWith('image/')
		globalThis.URL.revokeObjectURL(studio.image_url) if studio.image_url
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
		dragging_file = no
		read_image(e.dataTransfer.files[0])

	<self.isn-Studio>
		<h1.isn-H1> "Color studio"
		<p.isn-DocPage-description>
			"Pick a color, explore its harmonies, pull colors from an image and collect a palette. "
			"Click any swatch to add it to the palette; click a palette color to edit it. "
			"The palette is saved in this browser."

		<div.isn-Studio-grid>
			<section.isn-Panel-card aria-label='Picker'>
				<h2.isn-H2> "Pick"
				<StudioColorArea studio=studio>
				<label.isn-Field>
					<span.isn-Field-label> "Hue {studio.hue}°"
					<input.isn-Range.isn-Range--hue type='range' min=0 max=360 value=studio.hue @input=studio.setHue(e.target.valueAsNumber)>
				<label.isn-Field>
					<span.isn-Field-label> "Opacity {Math.round(studio.alpha * 100)}%"
					<input.isn-Range.isn-Range--alpha
						type='range' min=0 max=100 value=Math.round(studio.alpha * 100)
						style="--isn-alpha-color: {studio.opaque}"
						@input=studio.setAlpha(e.target.valueAsNumber / 100)
					>
				<div.isn-Studio-current style="background: {studio.color}; color: {readableOn(studio.color)}">
					<input.isn-Studio-text
						.is-invalid=studio.draft_invalid
						aria-label='Color value'
						ariaInvalid=(studio.draft_invalid ? 'true' : null)
						value=studio.text
						@input=studio.type(e.target.value)
						@blur=studio.finishTyping!
						@keydown.enter=studio.finishTyping!
					>
					if studio.draft_invalid
						<span.isn-Studio-invalid> "Not a color"
				<div.isn-Segmented role='group' aria-label='Format'>
					for f in FORMATS
						<button.isn-Segmented-item
							type='button'
							aria-pressed=(studio.format == f ? 'true' : 'false')
							.is-selected=(studio.format == f)
							@click=studio.setFormat(f)
						> f
				<div.isn-Studio-actions>
					<Button size='S' icon='Add' @click=studio.add(studio.color)> "Add to palette"
					<Button size='S' variant='secondary' treatment='outline' icon='Copy' @click=copy(studio.formatted, 'color')>
						copied == 'color' ? 'Copied' : 'Copy'

			<section.isn-Panel-card aria-label='Harmonies'>
				<h2.isn-H2> "Harmonies"
				for h in HARMONIES
					<div.isn-Studio-harmony>
						<div.isn-Studio-harmonyHead>
							<h3.isn-H4> h.label
							for [key, label] in h.counts
								<label.isn-Field.isn-Field--inline>
									<span.isn-Field-label> label
									<input.isn-Input.isn-Input--number
										type='number' min=1 max=60
										value=studio[key]
										@change=studio.setCount(key, e.target.valueAsNumber)
									>
						<SwatchRow colors=studio.harmonies[h.key] studio=studio>

			<section.isn-Panel-card aria-label='Spectrum tokens and image'>
				<h2.isn-H2> "Nearest Spectrum colors"
				<p.isn-Help> "Spectrum color-scale tokens closest to the current color in this theme. Click one to copy var(…)."
				<ul.isn-Studio-tokens>
					for t in nearest
						<li>
							<button.isn-Studio-token type='button' @click=copy("var({t.name})", t.name)>
								<span.isn-Swatch.isn-Swatch--static> <span style="background: {t.color}">
								<span.isn-Studio-tokenName> copied == t.name ? 'Copied var()' : t.name
				<h2.isn-H2> "Colors from an image"
				<label.isn-Drop
					.is-dragging=dragging_file
					@dragover.prevent=(dragging_file = yes)
					@dragleave=(dragging_file = no)
					@drop.prevent=drop
				>
					<input.isn-Drop-input type='file' accept='image/*' @change=read_image(e.target.files[0])>
					if studio.image_url
						<img.isn-Drop-image src=studio.image_url alt='Image to take colors from'>
					else
						<Icon name='Image' size='L'>
						<span> "Drop an image here, or click to choose one"
				if studio.image_url
					<SwatchRow colors=studio.image_colors studio=studio>
					<Button size='S' variant='secondary' treatment='outline' icon='Close' @click=studio.clearImage!> "Remove image"

		<section.isn-Panel-card.isn-Studio-palette aria-label='Palette'>
			<div.isn-Studio-paletteHead>
				<h2.isn-H2> "Palette ({studio.palette.length})"
				if studio.palette.length
					<Button size='S' variant='secondary' treatment='outline' icon='Copy' @click=copy(studio.palette_text, 'palette')>
						copied == 'palette' ? 'Copied' : 'Copy list'
					<Button size='S' variant='secondary' treatment='outline' icon='Code' @click=copy(studio.palette_css, 'css')>
						copied == 'css' ? 'Copied' : 'Copy as CSS variables'
					<Button size='S' variant='negative' treatment='outline' icon='Delete' @click=studio.clearPalette!> "Clear"
			if studio.palette.length
				<ul.isn-Studio-paletteList>
					for color in studio.palette
						<li.isn-Studio-paletteItem>
							<button.isn-Swatch.isn-Swatch--large type='button' title='Edit this color' aria-label="Edit {studio.format_of(color)}" @click=studio.setColor(color)>
								<span style="background: {color}">
							<code> studio.format_of(color)
							<button.isn-IconButton type='button' aria-label="Remove {studio.format_of(color)}" @click=studio.remove(color)>
								<Icon name='Close' size='S'>
			else
				<p.isn-Help> "Empty. Click a swatch or Add to palette."
