import { AlertBanner, AlertBannerStore } from 'simba/alert-banner'

# Renders an AlertBanner for the docs from the playground's values (see alert-banner.docs.ts),
# carried into the tag by one AlertBannerStore. Its close button writes `open` back.
export tag AlertBannerPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = AlertBannerStore.create!

	def closed
		change('open', no) if change

	def render
		store.update(values)
		<self.docs-AlertBannerDemo>
			<AlertBanner store=store style=styleText @close=closed>

# a banner spans what it sits in: here, a panel the width of the stage
global css .docs-AlertBannerDemo
	display: block
	inline-size: min(100%, 720px)
