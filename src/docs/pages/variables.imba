import { onSnapshot } from 'mobx-state-tree'
import { VariablesStore } from './variables.store'
import { collectVariables, kindOf, KINDS, GROUPS, referenceOf } from '../css-vars'
import { theme } from '../../theme/theme-store'
import { Button } from '../../components/button/button'

# Every --spectrum-* variable the page loaded (from the tokens in tokens.styles.imba),
# with its value in the current theme, a preview, and the var() chain it resolves through.
export tag VariablesPage
	store = VariablesStore.create!
	copied = null
	#off = []
	#timer = null

	def mount
		store.loadQuery(globalThis.location.search)
		read_variables!
		#off.push onSnapshot(store) do
			write_url!
			imba.commit!
		#off.push theme.subscribe do
			# values differ per theme: resolve again after the classes changed
			globalThis.requestAnimationFrame do
				read_variables!
				imba.commit!

	def unmount
		for off in #off
			off!
		#off = []

	def write_url
		const query = store.query
		globalThis.history.replaceState(globalThis.history.state, '', globalThis.location.pathname + (query ? "?{query}" : ''))

	# Resolves each variable on a hidden probe that has its group's theme class, so the
	# dark tokens show dark values even while the page is light.
	def read_variables
		const vars = collectVariables(globalThis.document.styleSheets)
		const probes = {}
		const color = theme.resolvedColor
		const scale = theme.scale
		const classes_for = do(group)
			const c = group == 'light' or group == 'dark' ? group : color
			const s = group == 'medium' or group == 'large' ? group : scale
			"spectrum spectrum--{c} spectrum--{s}"
		for g in GROUPS
			const probe = globalThis.document.createElement('div')
			probe.className = classes_for(g.value)
			probe.hidden = yes
			$probes.appendChild(probe)
			probes[g.value] = globalThis.getComputedStyle(probe)
		const resolved = vars.map do(v)
			const value = probes[v.group].getPropertyValue(v.name).trim! or v.raw
			{ ...v, resolved: value, kind: kindOf(v.name, value) }
		$probes.innerHTML = ''
		store.load(resolved)

	def copy name
		try
			await globalThis.navigator.clipboard.writeText("var({name})")
			copied = name
		catch
			copied = null
		globalThis.clearTimeout(#timer)
		#timer = globalThis.setTimeout((do
			copied = null
			imba.commit!
		), 1200)
		imba.commit!

	<self.isn-Vars>
		<div$probes.isn-Vars-probes aria-hidden='true'>
		<h1.isn-H1> "CSS variables"
		<p.isn-DocPage-description>
			"Every Spectrum token on this page, with its value in the current theme. "
			"Click a name to copy var(--name). Override them in global css to restyle the whole app; "
			"the component pages list each component's own --mod-* properties."

		<div.isn-Vars-filters>
			<input.isn-Input.isn-Vars-search
				type='search'
				placeholder='Search names and values, e.g. "gray 800" or "button"'
				aria-label='Search variables'
				value=store.search
				@input=store.setSearch(e.target.value)
			>
			<label.isn-Field.isn-Field--inline>
				<span.isn-Field-label> "Defined in"
				<select.isn-Select @change=store.set('group', e.target.value)>
					<option value='all' selected=(store.group == 'all')> "All"
					for g in GROUPS
						<option value=g.value selected=(store.group == g.value)> g.label
			<div.isn-Chips role='group' aria-label='Kinds'>
				for k in KINDS
					<button.isn-Chip
						type='button'
						aria-pressed=(store.kind_selected(k.value) ? 'true' : 'false')
						.is-selected=store.kind_selected(k.value)
						@click=store.toggleKind(k.value)
					> k.label
			<label.isn-Check>
				<input type='checkbox' checked=store.only_references @change=store.set('only_references', e.target.checked)>
				<span> "Only references"
			<label.isn-Check>
				<input type='checkbox' checked=store.show_chain @change=store.set('show_chain', e.target.checked)>
				<span> "Show var() chain"

		<p.isn-Help aria-live='polite'>
			"{store.filtered.length} of {store.total} variables"
			if store.search or store.kinds.length or store.group != 'all' or store.only_references
				" · "
				<a href='#' @click.prevent=store.clearFilters!> "Clear filters"

		for [group, label, items] in store.sections
			<section.isn-Vars-section>
				<h2.isn-H2> "{label} ({items.length})"
				<div.isn-Vars-list>
					for v in items
						<div.isn-Var key="{v.group}{v.name}">
							<div.isn-Var-preview.isn-Var-preview--{v.kind}>
								if v.kind == 'color'
									<span.isn-Var-swatch> <span style="background: {v.resolved}">
								elif v.kind == 'size'
									<span.isn-Var-bar style="inline-size: min({v.resolved}, 100%)">
								elif v.kind == 'opacity'
									<span.isn-Var-swatch> <span style="background: var(--spectrum-gray-900); opacity: {v.resolved}">
								elif v.kind == 'font'
									<span.isn-Var-font style=(v.name.includes('family') ? "font-family: {v.resolved}" : "font-weight: {v.resolved}")> "Aa"
								elif v.kind == 'duration'
									<span.isn-Var-kind> "⏱"
							<button.isn-Var-name type='button' title='Copy var(…)' @click=copy(v.name)>
								copied == v.name ? 'Copied var()' : v.name
							<div.isn-Var-value>
								<code> v.resolved
								if referenceOf(v.raw)
									if store.show_chain
										<span.isn-Var-chain> store.chain(v.name).slice(1).join(' → ')
									else
										<span.isn-Var-chain> v.raw
		if store.has_more
			<Button variant='secondary' treatment='outline' @click=store.showMore!>
				"Show more ({store.filtered.length - store.limit} left)"
		if store.total and !store.filtered.length
			<p> "No variable matches these filters."
