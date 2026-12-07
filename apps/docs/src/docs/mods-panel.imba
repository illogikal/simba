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

	<self.isn-ModsPanel>
		<p.isn-Help>
			"Spectrum reads these custom properties before its own tokens. Set them on the tag "
			"(as below) or on any ancestor to restyle without overriding Spectrum's selectors."
		<input.isn-Input.isn-ModsPanel-filter
			type='search'
			placeholder='Filter, e.g. radius'
			value=filter
			@input=(filter = e.target.value)
		>
		<table.isn-Table>
			<thead> <tr>
				<th> "Custom property"
				<th> "Current value"
				<th> "Override"
			<tbody>
				for name in names
					<tr .is-set=playground.mods.has(name)>
						<td> <code> name
						<td.isn-Table-muted> <code> resolved[name] or '—'
						<td>
							<input.isn-Input
								value=(playground.mods.get(name) or '')
								placeholder=(resolved[name] or 'value')
								aria-label="Override {name}"
								@change=playground.setMod(name, e.target.value)
							>
				if names.length == 0
					<tr> <td colSpan=3> "No custom properties match."
