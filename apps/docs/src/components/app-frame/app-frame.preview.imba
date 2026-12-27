import { AppFrame, AppFrameStore } from 'simba/app-frame'
import { SideNav, SideNavItem } from 'simba/side-nav'
import { t } from '../../i18n/index'
import { changedValues } from '../../docs/preview-values'

# Renders an AppFrame for the docs from the playground's values, carried into the tag by one
# AppFrameStore, in a box the size of a small window so the header, navigation, page and footer
# are all in view. Below `narrowAt` the navigation is a panel; the "narrow" presets set it high
# so the box is narrow enough.
export tag AppFramePreview
	prop values = {}
	prop styleText = ''

	store = AppFrameStore.create!
	#applied = {}

	def render
		# only what the playground changed, so opening the panel with its own menu button is not
		# undone by the next render (see docs/preview-values.ts)
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-AppFrameDemo>
			<AppFrame store=store style=styleText>
				<strong slot='header'> t("components.app-frame.demo.brand")
				<SideNav slot='nav' label=t("components.app-frame.demo.sections") value='inbox'>
					<SideNavItem label=t("components.app-frame.demo.inbox") value='inbox'>
					<SideNavItem label=t("components.app-frame.demo.sent") value='sent'>
					<SideNavItem label=t("components.app-frame.demo.drafts") value='drafts'>
				<div.docs-AppFrameDemo-page>
					<p> t("components.app-frame.demo.page")
				<p slot='aside'> t("components.app-frame.demo.aside")
				<p slot='footer'> t("components.app-frame.demo.footer")

global css .docs-AppFrameDemo
	display: block
	inline-size: 100%
	max-inline-size: none
	block-size: 320px
	border: 1px solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-100)
	overflow: auto

global css .docs-AppFrameDemo-page
	padding: 16px 24px

global css .docs-AppFrameDemo-page p, .docs-AppFrameDemo p
	margin: 0
	font-size: var(--spectrum-font-size-100)
