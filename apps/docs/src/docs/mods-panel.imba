import { t } from '../i18n/index'
import { ColorField } from 'simba/color-field'
import { FontField } from 'simba/font-field'
import { uiIcon, uiIconBox } from 'simba/ui-icons'
# the shared quarter-turn the table, accordion and asset list use
import 'simba/chevron-styles'
import { SpacingField } from 'simba/spacing-field'
import { Picker } from 'simba/picker'
import { parseColor } from 'simba/color'
import { variableNameIn } from 'simba/css-vars'
import { MOD_HOOKS } from './mod-hooks.generated'

# The order the sections are shown in, and the order of the groups inside each one. A component
# reading another's hooks is the normal case rather than an oddity — a combo box reads 199 of
# them against 56 of its own — so its own come first and the rest are there when they are wanted.
const SECTIONS = ['own', 'other', 'global']
const KINDS = ['color', 'size', 'spacing', 'corner', 'type', 'motion', 'layout', '']

# Hooks whose value is one of a fixed set of CSS keywords, and the set. A text box there invites
# a value the browser silently drops, so those few get a Picker instead. Keyed off the name, like
# everything else here: a hook naming `cursor-style` takes a cursor keyword and nothing else does.
const KEYWORDS = {
	'cursor-style': ['default', 'pointer', 'text', 'move', 'grab', 'grabbing', 'not-allowed', 'col-resize', 'row-resize', 'ew-resize', 'ns-resize', 'none']
}

# The "Mods" tab: every --mod-* custom property the component's Spectrum CSS reads,
# with the value it currently resolves to in the preview and a field to override it.
# Overrides go into the playground, so they also show up in the code and the URL.
export tag ModsPanel
	prop playground
	prop previewRoot = null
	filter = ''
	resolved = {}
	# which base rows have their states showing, by base name
	open = {}
	# which value-kind groups are open, by "<section>|<kind>". Closed is the default: ten groups
	# of rows is a wall, and the counts on the headers are there so the wall need not be opened
	# to be read.
	openKinds = {}

	get names
		const q = filter.trim!.toLowerCase!
		(playground.spec.mods or []).filter do(name) !q or name.includes(q)

	# The generated facts about this component's hooks, by name. A spec that lists its mods by
	# hand has none, and then every row is simply uncategorised, which is what it was before.
	get facts
		const out = {}
		for hook in (MOD_HOOKS[playground.spec.id] or [])
			out[hook.name] = hook
		out

	def factFor name
		facts[name] or { name: name, section: 'own', kind: '', base: name, state: '' }

	# Sections, each holding groups, each holding one row per base property with its states
	# gathered under it. Built from the names the filter left, so a search cuts across the lot
	# and a group with nothing left in it does not draw.
	get sections
		const shown = names
		const byBase = {}
		for name in shown
			const fact = factFor(name)
			const key = "{fact.section}|{fact.kind}|{fact.base}"
			byBase[key] ||= { section: fact.section, kind: fact.kind, base: fact.base, rows: [] }
			byBase[key].rows.push(fact)
		const groups = {}
		for own key, entry of byBase
			# the base row is the one with no state, when the filter left it in; otherwise the
			# first state stands in for it, so a search for "hover" still shows something
			entry.rows = entry.rows.sort do(a, b) (a.state == '' ? -1 : b.state == '' ? 1 : (a.state > b.state ? 1 : -1))
			const k = "{entry.section}|{entry.kind}"
			groups[k] ||= { section: entry.section, kind: entry.kind, bases: [] }
			groups[k].bases.push(entry)
		const out = []
		for section in SECTIONS
			const inSection = []
			for kind in KINDS
				const group = groups["{section}|{kind}"]
				continue unless group
				group.bases = group.bases.sort do(a, b) (a.base > b.base ? 1 : -1)
				inSection.push(group)
			out.push({ section: section, groups: inSection }) if inSection.length
		out

	# A group's key, and whether it is showing. While a filter is on, every group that still has
	# rows is open: a search that answers with nothing but headers has not answered.
	def kindKey group, kind
		"{group.section}|{kind.kind}"

	def kindOpen group, kind
		return yes if filter.trim!
		!!openKinds[kindKey(group, kind)]

	def toggleKind group, kind
		const key = kindKey(group, kind)
		openKinds = Object.assign({}, openKinds, { [key]: !openKinds[key] })

	# What the header says it holds: the rows that would appear, and the hooks behind them. The
	# two differ wherever states fold — a combo box's Color is ten rows and thirty-four hooks —
	# and with the group shut the second number is the one that says how much is in there.
	def kindCount kind
		let hooks = 0
		for entry in kind.bases
			hooks += entry.rows.length
		{ rows: kind.bases.length, hooks: hooks }

	# Every group on the page, so one press can open or shut the lot.
	get everyKindKey
		const keys = []
		for group in sections
			for kind in group.groups
				keys.push(kindKey(group, kind))
		keys

	get allKindsOpen
		const keys = everyKindKey
		keys.length > 0 and keys.every(do(key) !!openKinds[key])

	def toggleAllKinds
		const next = {}
		const opening = !allKindsOpen
		for key in everyKindKey
			next[key] = opening
		openKinds = next

	def sectionLabel section
		section == 'own' ? t('mods.sectionOwn') : section == 'other' ? t('mods.sectionOther') : t('mods.sectionGlobal')

	def kindLabel kind
		const key = kind ? "kind{kind[0].toUpperCase!}{kind.slice(1)}" : 'kindOther'
		t("mods.{key}")

	# Whether this one is a color, decided by what it currently comes out as rather than by
	# its name: `--mod-button-border-color` is a color and `--mod-button-height` is not, and
	# names do not always say so as plainly as those two do.
	def keywordsFor name
		for own fragment, options of KEYWORDS
			return options if name.indexOf(fragment) >= 0
		null

	# Which part of a typeface a hook sets, read off its name. `--mod-button-font-weight` is a
	# weight and nothing else, so the row gets the font field narrowed to that one part rather
	# than a text box that would take anything. `font-stlye` is upstream's spelling of one of
	# them and is still read by a stylesheet, so it is matched too.
	def fontFacetFor name
		return 'family' if name.indexOf('font-family') >= 0
		return 'weight' if name.indexOf('font-weight') >= 0
		return 'size' if name.indexOf('font-size') >= 0
		return 'style' if name.indexOf('font-style') >= 0 or name.indexOf('font-stlye') >= 0
		return 'lineHeight' if name.indexOf('line-height') >= 0
		null

	# A hook that takes a length. The generator has already worked the kind out from the name, so
	# this is only asking which kinds are lengths — and a font size, which is a length too, has
	# gone to the font field by the time this is asked.
	def isLengthHook name
		const kind = facts[name] and facts[name].kind
		kind == 'spacing' or kind == 'size' or kind == 'corner'

	def isColor name
		# A typeface part or a length is never a color, whatever its override reads as: a line
		# height set to `var(--spectrum-line-height-100)` is a reference like any other, and the
		# rule below would otherwise hand the row the color field the moment one was chosen.
		return no if fontFacetFor(name) or isLengthHook(name)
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
	# The copy doc-page renders off-screen with everything open, which sits inside the stage; the
	# stage itself when there is no copy. Found rather than passed: a `$ref` declared in one
	# branch of that page's render and read from another does not come back as an element.
	def measureRootNow
		return previewRoot unless previewRoot
		previewRoot.querySelector('.docs-Stage-measure') or previewRoot

	# Every Spectrum element in the tree, the component's own first.
	#
	# A hook belongs to the element whose name it carries — `--mod-menu-item-height` is the
	# menu's, not the combo box's — and reading them all off one root is why the Current column
	# was empty for three rows in four. Rather than keeping a table of which prefix means which
	# class, each hook is read from the first element that resolves it to anything: the element
	# that answers is the element it belongs to, and nothing has to be kept in step as hooks are
	# added.
	def measurable root
		const own = root.querySelector(".spectrum-{playground.spec.tag}")
		const all = [...root.querySelectorAll('[class*="spectrum-"]')]
		const ordered = own ? [own, ...all.filter(do(el) el != own)] : all
		ordered.slice(0, 400)

	def measure
		const root = measureRootNow!
		return unless root
		const elements = measurable(root)
		return unless elements.length
		# One `getComputedStyle` per element, then every hook read against each in turn. The
		# other way round — a style object per hook — is the same answer at four hundred times
		# the cost.
		const styles = elements.map(do(el) globalThis.getComputedStyle(el))
		const next = {}
		for name in (playground.spec.mods or [])
			const spectrum = spectrumName(name)
			let found = ''
			for style in styles
				found = style.getPropertyValue(name).trim! or style.getPropertyValue(spectrum).trim!
				break if found
			next[name] = found
		resolved = next

	# A color mod gets the color field, with variables on: an override is very often another of
	# the theme's own variables rather than a color picked out of the air, and the field keeps
	# `var(--spectrum-blue-900)` as written rather than flattening it to whatever it comes out as
	# today. Everything else stays a text box, because a mod can be a length, a duration, or
	# anything else CSS takes.
	def renderField name
		const options = keywordsFor(name)
		if options
			<Picker
				value=(playground.mods.get(name) or '')
				options=options.join('\n')
				placeholder=(resolved[name] or t('mods.value'))
				ariaLabel=t("mods.overrideName", name: name)
				@change=playground.setMod(name, e.detail.value)
			>
		elif isColor(name)
			<ColorField
				value=(playground.mods.get(name) or '')
				variables=yes
				fullWidth=yes
				placeholder=(resolved[name] or t('mods.value'))
				# What it is now, so the swatch shows the color about to be changed rather than an
				# empty square. It is never written back.
				placeholderColor=(resolved[name] or '')
				ariaLabel=t("mods.overrideName", name: name)
				@change=playground.setMod(name, e.detail.value)
			>
		elif fontFacetFor(name)
			const facet = fontFacetFor(name)
			const held = playground.mods.get(name) or ''
			# One row sets one thing, so the field is narrowed to that part. Only the matching
			# prop is filled: the other four would be a second value for a row that has one.
			<FontField
				facet=facet
				family=(facet == 'family' ? held : '')
				weight=(facet == 'weight' ? held : '')
				fontSize=(facet == 'size' ? held : '')
				fontStyle=(facet == 'style' ? held : '')
				lineHeight=(facet == 'lineHeight' ? held : '')
				variables=yes
				fullWidth=yes
				showSample=no
				label=''
				ariaLabel=t("mods.overrideName", name: name)
				@change=playground.setMod(name, e.detail.value)
			>
		elif isLengthHook(name)
			<SpacingField
				value=(playground.mods.get(name) or '')
				variables=yes
				fullWidth=yes
				placeholder=(resolved[name] or t('mods.value'))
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

	def rendered
		# measure after the preview has re-rendered with the latest values
		globalThis.requestAnimationFrame do
			const before = JSON.stringify(resolved)
			measure!
			imba.commit! if JSON.stringify(resolved) != before

	<self.docs-ModsPanel>
		<p.docs-Help>
			t("mods.help")
		<div.docs-ModsPanel-tools>
			<input.docs-Input.docs-ModsPanel-filter
				type='search'
				placeholder=t('mods.filter')
				value=filter
				@input=(filter = e.target.value)
			>
			if everyKindKey.length
				<button.docs-ModsPanel-all
					type='button'
					disabled=(!!filter.trim!)
					@click=toggleAllKinds
				> allKindsOpen ? t('mods.collapseAll') : t('mods.expandAll')
		<table.docs-Table>
			<thead> <tr>
				<th> t("mods.property")
				<th> t("mods.current")
				<th [min-width: 150px]> t("mods.override")
			for group in sections
				<tbody.docs-ModsPanel-section key=group.section>
					<tr.docs-ModsPanel-sectionRow> <th colSpan=3 scope='colgroup'>
						sectionLabel(group.section)
				for kind in group.groups
					<tbody.docs-ModsPanel-group key="{group.section}-{kind.kind}">
						<tr.docs-ModsPanel-groupRow .is-open=kindOpen(group, kind)>
							<th colSpan=3 scope='colgroup'>
								<button.docs-ModsPanel-groupToggle
									type='button'
									aria-expanded=(kindOpen(group, kind) ? 'true' : 'false')
									@click=toggleKind(group, kind)
								>
									# Spectrum's own chevron, turned a quarter by the shared
									# `spectrum-Chevron--turns` off the `aria-expanded` already on
									# this button — not a `›` typed into `content`.
									<svg.docs-ModsPanel-groupChevron.spectrum-UIIcon.spectrum-UIIcon-ChevronRight100.spectrum-Chevron.spectrum-Chevron--turns
										viewBox=uiIconBox('ChevronRight100')
										focusable='false'
										aria-hidden='true'
									>
										for part in uiIcon('ChevronRight100')
											<path d=part.d transform=part.transform
												.spectrum-UIIcon--medium=(part.scale == 'medium')
												.spectrum-UIIcon--large=(part.scale == 'large')
											>
									<span.docs-ModsPanel-groupName> kindLabel(kind.kind)
									<span.docs-ModsPanel-groupCount>
										t('mods.groupCount', rows: kindCount(kind).rows, hooks: kindCount(kind).hooks)
						for entry in kind.bases when kindOpen(group, kind)
							# One row for the property, then its states under it when they are asked for. A
							# page sets one state at a time, so eight rows that differ only in their last word
							# are eight rows of noise until the moment one of them is wanted.
							const states = entry.rows.filter do $1.state
							const head = entry.rows[0]
							<tr .is-set=playground.mods.has(head.name)>
								<td>
									<code> head.name
									if states.length
										<button.docs-ModsPanel-states
											type='button'
											aria-expanded=(open[entry.base] ? 'true' : 'false')
											@click=(open = Object.assign({}, open, { [entry.base]: !open[entry.base] }))
										> open[entry.base] ? t('mods.collapse') : t('mods.states', count: states.length)
								<td.docs-Table-muted> <code> resolved[head.name] or '—'
								<td> renderField(head.name)
							if open[entry.base]
								for row in states
									<tr.docs-ModsPanel-state key=row.name .is-set=playground.mods.has(row.name)>
										<td> <code> row.state
										<td.docs-Table-muted> <code> resolved[row.name] or '—'
										<td> renderField(row.name)
			if names.length == 0
				<tbody> <tr> <td colSpan=3> t("mods.none")
