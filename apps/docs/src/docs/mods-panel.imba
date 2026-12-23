import { t } from '../i18n/index'
import { ColorField } from 'simba/color-field'
import { parseColor } from 'simba/color'
import { variableNameIn } from 'simba/css-vars'

# The "Mods" tab: every --mod-* custom property the component's Spectrum CSS reads,
# with the value it currently resolves to in the preview and a field to override it.
# Overrides go into the playground, so they also show up in the code and the URL.
export tag ModsPanel
	prop playground
	prop previewRoot = null
	filter = ''
	resolved = {}

	get names
		const q = filter.trim!.toLowerCase!
		(playground.spec.mods or []).filter do(name) !q or name.includes(q)

	# Whether this one is a color, decided by what it currently comes out as rather than by
	# its name: `--mod-button-border-color` is a color and `--mod-button-height` is not, and
	# names do not always say so as plainly as those two do.
	def isColor name
		const override = playground.mods.get(name) or ''
		# A reference is a color here even though it does not read as one: the whole point of
		# the field is that it keeps `var(--spectrum-red-900)` as written, and judging the row
		# by that text alone would turn the color field back into a text box the moment one
		# was typed into it.
		return yes if variableNameIn(override)
		return yes if parseColor(override, 'hsv')
		!!parseColor(resolved[name] or '', 'hsv')

	# The Spectrum variable a mod overrides: --mod-button-height → --spectrum-button-height
	def spectrumName name
		name.replace(/^--mod-/, '--spectrum-')

	# The component's own Spectrum element (`.spectrum-<Tag>`, e.g. .spectrum-ProgressCircle), where
	# its --mod-* properties apply; the first Spectrum element as a fallback.
	def measure
		return unless previewRoot
		const root = previewRoot.querySelector(".spectrum-{playground.spec.tag}") or previewRoot.querySelector('[class*="spectrum-"]')
		return unless root
		const styles = globalThis.getComputedStyle(root)
		const next = {}
		for name in (playground.spec.mods or [])
			next[name] = styles.getPropertyValue(name).trim! or styles.getPropertyValue(spectrumName(name)).trim!
		resolved = next

	def rendered
		# measure after the preview has re-rendered with the latest values
		globalThis.requestAnimationFrame do
			const before = JSON.stringify(resolved)
			measure!
			imba.commit! if JSON.stringify(resolved) != before

	<self.docs-ModsPanel>
		<p.docs-Help>
			t("mods.help")
		<input.docs-Input.docs-ModsPanel-filter
			type='search'
			placeholder=t('mods.filter')
			value=filter
			@input=(filter = e.target.value)
		>
		<table.docs-Table>
			<thead> <tr>
				<th> t("mods.property")
				<th> t("mods.current")
				<th> t("mods.override")
			<tbody>
				for name in names
					<tr .is-set=playground.mods.has(name)>
						<td> <code> name
						<td.docs-Table-muted> <code> resolved[name] or '—'
						<td>
							# A color mod gets the color field, with variables on: an override is very often
							# another of the theme's own variables rather than a color picked out of the air, and
							# the field keeps `var(--spectrum-blue-900)` as written rather than flattening it to
							# whatever it comes out as today. Everything else stays a text box, because a mod can
							# be a length, a duration, or anything else CSS takes.
							if isColor(name)
								<ColorField
									value=(playground.mods.get(name) or '')
									size='S'
									variables=yes
									placeholder=(resolved[name] or t('mods.value'))
									# What it is now, so the swatch shows the color about to be changed rather
									# than an empty square. It is never written back.
									placeholderColor=(resolved[name] or '')
									ariaLabel=t("mods.overrideName", name: name)
									@change=playground.setMod(name, e.detail.value)
								>
							else
								<input.docs-Input
									value=(playground.mods.get(name) or '')
									placeholder=(resolved[name] or t('mods.value'))
									aria-label=t("mods.overrideName", name: name)
									@change=playground.setMod(name, e.target.value)
								>
				if names.length == 0
					<tr> <td colSpan=3> t("mods.none")
