# All of the DeviceMockup's styles: Spectrum ships none for this one, so the tag's own rules
# are the whole of device-mockup.styles.imba.
import './device-mockup.styles'
import { DeviceMockupStore } from './device-mockup.store'
import { connectStore } from '../../lib/store-tag'

export * from './device-mockup.store'

# A screenshot in a device: a browser window, a phone, or the two together. Its data lives in
# a DeviceMockupStore (device-mockup.store.imba):
#
#   <DeviceMockup screen='/images/app.png' url='simba.dev' alt='The dashboard'>
#   <DeviceMockup kind='phone' phoneScreen='/images/app-small.png'>
#   <DeviceMockup kind='both' screen=wide phoneScreen=tall>
#       # with no pictures, what you slot in is what the device shows
#
# Each frame has a named slot (`browser`, `phone`), so a live page — or anything else — can
# be put in the device instead of a picture. A picture with no `alt` is decoration: it is
# hidden from screen readers rather than read out, because the device around it is the point.
export tag DeviceMockup
	<self.isn-DeviceMockup
		.is-scene=store.isScene
		.is-flat=!store.shadow
		.is-wide=store.wide
	>
		if store.showsBrowser
			<figure.isn-DeviceMockup-browser>
				<div.isn-DeviceMockup-browserBar>
					<span.isn-DeviceMockup-dots>
						<span.isn-DeviceMockup-dot>
						<span.isn-DeviceMockup-dot>
						<span.isn-DeviceMockup-dot>
					<span.isn-DeviceMockup-url> store.url
				<div.isn-DeviceMockup-browserScreen>
					if store.screen
						<img.isn-DeviceMockup-image
							src=store.screen
							alt=store.browserAlt
							ariaHidden=(store.decorative ? 'true' : null)
						>
					<slot name='browser'>
		if store.showsPhone
			<figure.isn-DeviceMockup-phone>
				<div.isn-DeviceMockup-phoneFrame>
					if store.phoneScreen
						<img.isn-DeviceMockup-image
							src=store.phoneScreen
							alt=store.browserAlt
							ariaHidden=(store.decorative ? 'true' : null)
						>
					<slot name='phone'>

connectStore(DeviceMockup, DeviceMockupStore)
