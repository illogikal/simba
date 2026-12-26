import { onSnapshot } from 'mobx-state-tree'
import { VariablesStore } from './variables.store'
import { collectVariables, kindOf, KINDS, GROUPS, referenceOf } from '../css-vars'
import { theme } from 'simba/theme'
import { VariableRow } from '../variable-row'
import { themeOverrides } from '../theme-overrides.store'
import { Button } from 'simba/button'
import { Search } from 'simba/search'
import { Picker } from 'simba/picker'
import { TagGroup } from 'simba/tag-group'
import { Checkbox } from 'simba/checkbox'
import { ActionButton } from 'simba/action-button'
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

	# "all=All" then each group, one per line, for the Picker
	get groupOptions
		["all={t("variables.all")}", ...GROUPS.map(do(g) "{g.value}={t("variables.groups.{g.value}")}")].map(do "{$1}\n").join('')

	# the kinds by their names in the page's language, for the TagGroup
	get kindTags
		KINDS.map(do(k) t("variables.kinds.{k.value}")).join(',')

	get selectedKindTags
		KINDS.filter(do(k) store.kindSelected(k.value)).map(do(k) t("variables.kinds.{k.value}")).join(',')

	def kindNamed name
		const kind = KINDS.find(do(k) t("variables.kinds.{k.value}") == name)
		kind ? kind.value : ''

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
			# simba's own controls. Each one's `change`/`input` carries a detail; the native events
			# of the elements inside them bubble up after it without one, and are passed over.
			<Search.docs-Vars-search
				label=t('variables.searchLabel')
				placeholder=t('variables.search')
				value=store.search
				@input=(store.setSearch(e.detail.value) if e.detail)
				@clear=store.setSearch('')
			>
			<Picker.docs-Vars-group
				label=t("variables.definedIn")
				options=groupOptions value=store.group
				@change=(store.set('group', e.detail.value) if e.detail and e.detail.value)
			>
			# the kinds as tags to tick, several at once; the tags carry their names in the
			# page's language, which `kindNamed` turns back into the kind
			<TagGroup
				label=t('variables.kindsLabel')
				tags=kindTags
				selection='multiple'
				selected=selectedKindTags
				@change=(store.toggleKind(kindNamed(e.detail.value)) if e.detail and e.detail.value)
			>
			<Checkbox
				label=t("variables.onlyReferences")
				checked=store.onlyReferences
				@change=(store.set('onlyReferences', e.detail.checked) if e.detail)
			>
			<Checkbox
				label=t("variables.showChain")
				checked=store.showChain
				@change=(store.set('showChain', e.detail.checked) if e.detail)
			>

		<p.docs-Help aria-live='polite'>
			t("variables.count", count: store.filtered.length, total: store.total)
			if store.search or store.kinds.length or store.group != 'all' or store.onlyReferences
				" · "
				# an action, not somewhere to go: a quiet button rather than a link to "#"
				<ActionButton.docs-Vars-clear quiet size='S' label=t("variables.clear") @click=store.clearFilters!>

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
