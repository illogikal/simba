import { SideNav, SideNavItem, SideNavStore } from 'simba/side-nav'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

const OVERVIEW_ICON = 'Home'
const REPORTS_ICON = 'ChartBarVert'
const SETTINGS_ICON = 'Settings'

# Renders a SideNav for the docs from the playground's values (see side-nav.docs.ts), carried
# into the tag by one SideNavStore.
#
# The rows are written as children, so the demo writes a few; pressing one tells the list which
# page the reader is on, which is what the playground's `value` field follows.
export tag SideNavPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SideNavStore.create!

	#applied = {}

	def chose e
		return unless change
		const value = e.detail and e.detail.value or ''
		#applied = { ...#applied, value: value }
		change('value', value)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-SideNavDemo>
			<SideNav store=store style=styleText @select=chose>
				if store.multiLevel
					<SideNavItem heading=t('components.side-nav.demo.recent')>
						<SideNavItem label=t('components.side-nav.demo.daily') value='daily' icon=(store.hasIcon ? REPORTS_ICON : '')>
						<SideNavItem label=t('components.side-nav.demo.weekly') value='weekly' icon=(store.hasIcon ? REPORTS_ICON : '')>
					<SideNavItem heading=t('components.side-nav.demo.all')>
						<SideNavItem label=t('components.side-nav.demo.settings') value='settings' icon=(store.hasIcon ? SETTINGS_ICON : '')>
				else
					<SideNavItem label=t('components.side-nav.demo.overview') value='overview' icon=(store.hasIcon ? OVERVIEW_ICON : '')>
					<SideNavItem label=t('components.side-nav.demo.reports') value='reports' icon=(store.hasIcon ? REPORTS_ICON : '')>
					<SideNavItem label=t('components.side-nav.demo.settings') value='settings' icon=(store.hasIcon ? SETTINGS_ICON : '')>

global css .docs-SideNavDemo
	inline-size: min(220px, 100%)
