import { t } from '../i18n/index'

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
							<input.docs-Input
								value=(playground.mods.get(name) or '')
								placeholder=(resolved[name] or t('mods.value'))
								aria-label=t("mods.overrideName", name: name)
								@change=playground.setMod(name, e.target.value)
							>
				if names.length == 0
					<tr> <td colSpan=3> t("mods.none")
