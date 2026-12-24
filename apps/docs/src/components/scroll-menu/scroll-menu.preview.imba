import { ScrollMenu, ScrollMenuStore } from 'simba/scroll-menu'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a ScrollMenu for the docs from the playground's values (see scroll-menu.docs.ts),
# carried into the tag by one ScrollMenuStore.
#
# The sections are supplied here rather than by the playground, which cannot edit a list of
# objects: four of them, long enough that the content really scrolls, which is the whole point
# of the component.
export tag ScrollMenuPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ScrollMenuStore.create!

	#applied = {}

	# The section being read — whether it was pressed in the menu or scrolled to — goes back to
	# the playground, so the Options tab and the code window show where the reader actually is.
	def moved e
		return unless change
		#applied = { ...#applied, current: e.detail.key }
		change('current', e.detail.key)

	# An id of this preview's own. The menu finds its sections by id, so two scroll menus on
	# one page need two sets of ids — which the presets page is, three of them side by side.
	# A page with one menu can use plain ids; a page with more than one has to do this.
	get uid
		#uid ||= "sm{Math.random!.toString(36).slice(2, 8)}"

	# The keys are written out one by one rather than built in a loop: the i18n test reads the
	# source for `t('…')` calls, and a key put together from a variable is a key it cannot
	# check — which is exactly how a missing translation would get past it.
	get sections
		[
			{ key: "{uid}-1", label: t('components.scroll-menu.demo.section1') }
			{ key: "{uid}-2", label: t('components.scroll-menu.demo.section2') }
			{ key: "{uid}-3", label: t('components.scroll-menu.demo.section3') }
			{ key: "{uid}-4", label: t('components.scroll-menu.demo.section4') }
		]

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		store.setSections(sections)
		<self>
			<ScrollMenu store=store style=styleText @change=moved @select=moved>
				for section in sections
					<section.docs-ScrollMenuDemo-section id=section.key>
						<div.docs-ScrollMenuDemo-heading> section.label
						for _, line in Array.from({ length: 14 })
							<p.docs-ScrollMenuDemo-line>

	css .docs-ScrollMenuDemo-section
		padding-block-end: var(--spectrum-spacing-400)

	css .docs-ScrollMenuDemo-heading
		margin: 0 0 var(--spectrum-spacing-200)
		font-size: var(--spectrum-font-size-200)

	css .docs-ScrollMenuDemo-line
		block-size: 10px
		margin: 0 0 var(--spectrum-spacing-100)
		border-radius: 4px
		background: var(--spectrum-gray-200)
