import { Tab, Tabs, TabsStore } from 'simba/tabs'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Tabs for the docs from the playground's values (see tabs.docs.ts), carried into
# the tag by one TabsStore.
#
# A strip with nothing in it is a line and no tabs, so the preview puts three in: the tabs are
# what the orientation, the size and the line are doing something to. The third is disabled,
# since a strip where one tab cannot be opened is the thing worth seeing work.
#
# Only what the playground changed is written into the store, so a tab opened by pressing it
# stays open: writing every value on every render would put `selected` back a frame later. The
# tab that was pressed goes back to the playground too, so the Options tab and the code window
# show the tab that is actually open rather than the one the preset named.
export tag TabsPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = TabsStore.create!

	#applied = {}

	# Pressing a tab is the same as changing `selected` in the playground.
	def opened e
		return unless change
		#applied = { ...#applied, selected: e.detail.key }
		change('selected', e.detail.key)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Tabs store=store style=styleText @change=opened>
				<Tab value='overview'> t('components.tabs.demo.overview')
				<Tab value='usage'> t('components.tabs.demo.usage')
				<Tab value='billing' disabled> t('components.tabs.demo.billing')
