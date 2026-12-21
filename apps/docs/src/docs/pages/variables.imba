import { onSnapshot } from 'mobx-state-tree'
import { VariablesStore } from './variables.store'
import { collectVariables, kindOf, KINDS, GROUPS, referenceOf } from '../css-vars'
import { theme } from 'simba/theme'
import { VariableRow } from '../variable-row'
import { themeOverrides } from '../theme-overrides.store'
import { Button } from 'simba/button'
import { t } from '../../i18n/index'

# Every --spectrum-* variable the page loaded (from the tokens in tokens.styles.imba),
# with its value in the current theme, a preview, and the var() chain it resolves through.
export tag VariablesPage
	store = VariablesStore.create!
	copied = null
	#off = []
	#timer = null

	def mount
		store.loadQuery(globalThis.location.search)
		readVariables!
		#off.push onSnapshot(store) do
			writeUrl!
			imba.commit!
		#off.push theme.subscribe do
			# values differ per theme: resolve again after the classes changed
			globalThis.requestAnimationFrame do
				readVariables!
				imba.commit!

	def unmount
		for off in #off
			off!
		#off = []

	def writeUrl
		const query = store.query
		globalThis.history.replaceState(globalThis.history.state, '', globalThis.location.pathname + (query ? "?{query}" : ''))

	# Resolves each variable on a hidden probe that has its group's theme class, so the
	# dark tokens show dark values even while the page is light.
	def readVariables
		const vars = collectVariables(globalThis.document.styleSheets)
		const probes = {}
		const color = theme.resolvedColor
		const scale = theme.scale
		const classesFor = do(group)
			const c = group == 'light' or group == 'dark' ? group : color
			const s = group == 'medium' or group == 'large' ? group : scale
			"spectrum spectrum--{c} spectrum--{s}"
		for g in GROUPS
			const probe = globalThis.document.createElement('div')
			probe.className = classesFor(g.value)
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

	<self.docs-Vars>
		<div$probes.docs-Vars-probes aria-hidden='true'>
		<h1.docs-H1> t("guides.variables")
		<p.docs-DocPage-description>
			t("variables.description")
		<p.docs-Help> t("usedBy.help")

		<div.docs-Vars-filters>
			<input.docs-Input.docs-Vars-search
				type='search'
				placeholder=t('variables.search')
				aria-label=t('variables.searchLabel')
				value=store.search
				@input=store.setSearch(e.target.value)
			>
			<label.docs-Field.docs-Field--inline>
				<span.docs-Field-label> t("variables.definedIn")
				<select.docs-Select @change=store.set('group', e.target.value)>
					<option value='all' selected=(store.group == 'all')> t("variables.all")
					for g in GROUPS
						<option value=g.value selected=(store.group == g.value)> t("variables.groups.{g.value}")
			<div.docs-Chips role='group' aria-label=t('variables.kindsLabel')>
				for k in KINDS
					<button.docs-Chip
						type='button'
						aria-pressed=(store.kindSelected(k.value) ? 'true' : 'false')
						.is-selected=store.kindSelected(k.value)
						@click=store.toggleKind(k.value)
					> t("variables.kinds.{k.value}")
			<label.docs-Check>
				<input type='checkbox' checked=store.onlyReferences @change=store.set('onlyReferences', e.target.checked)>
				<span> t("variables.onlyReferences")
			<label.docs-Check>
				<input type='checkbox' checked=store.showChain @change=store.set('showChain', e.target.checked)>
				<span> t("variables.showChain")

		<p.docs-Help aria-live='polite'>
			t("variables.count", count: store.filtered.length, total: store.total)
			if store.search or store.kinds.length or store.group != 'all' or store.onlyReferences
				" · "
				<a href='#' @click.prevent=store.clearFilters!> t("variables.clear")

		for [group, items] in store.sections
			<section.docs-Vars-section>
				<h2.docs-H2> t("variables.section", name: t("variables.groups.{group}"), count: items.length)
				<ul.docs-VarList>
					for v in items
						const referenced = referenceOf(v.raw)
						const scopes = themeOverrides.scopesFor(v.name)
						<li.docs-VarRow key="{v.group}{v.name}" .is-overridden=(scopes.length > 0)>
							<VariableRow
								name=v.name
								kind=v.kind
								value=v.resolved
								label=t("variables.groups.{v.group}")
								chain=(referenced ? (store.showChain ? store.chain(v.name) : [v.name, referenced]) : [])
								badge=(scopes.length ? t('themePage.overridden') : null)
								copied=(copied == v.name)
								onCopy=copy
							>
		if store.hasMore
			<Button variant='secondary' treatment='outline' @click=store.showMore!>
				t("variables.more", count: store.filtered.length - store.limit)
		if store.total and !store.filtered.length
			<p> t("variables.none")
