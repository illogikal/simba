# All of the AssetCard's styles: Spectrum's asset card CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './asset-card.styles'
import '../../lib/press.styles'
import { AssetCardStore } from './asset-card.store'
import { Asset, createAssetStore } from '../asset/asset'
import { connectStore } from '../../lib/store-tag'
import { tabStop } from '../../lib/tab-stop'
import { Checkbox } from '../checkbox/checkbox'

export * from './asset-card.store'

# Spectrum asset card: one thing in a gallery — its picture, its name, and whatever is worth
# saying about it. All of its data lives in an AssetCardStore (asset-card.store.imba):
#
#   <AssetCard title='Boat at dawn' detail='JPG' src=photo>
#   <AssetCard title='Drafts' kind='folder' selection='checkbox' selected>
#   <AssetCard title='Report' kind='file' selection='ordered' order=2>
#
# A card that can be picked is a button: clicking it, or pressing it with the keyboard, emits
# `select` with the new state. The card does not decide what being picked means — it says so
# and leaves the rest to the app, the same way the action bar does with its close button.
export tag AssetCard
	def pick
		return unless store.selectable
		store.toggle!
		emit('select', store.selected)

	def onkeydown e
		return unless store.selectable
		if e.key == 'Enter' or e.key == ' '
			e.preventDefault!
			pick!

	# A card that can't be picked is a picture with words, not a control: no tab stop at all.
	def rendered
		tabStop(self, store.selectable)

	get assetStore
		# one store, kept in step with the card's own fields
		#asset ||= createAssetStore({})
		#asset.update({ kind: store.kind, src: store.src })
		#asset

	<self.spectrum-AssetCard.{store.selectionClass}
		.spectrum-Pressable=store.selectable
		.is-selected=store.selected
		.is-drop-target=store.dropTarget
		role=(store.selectable ? 'checkbox' : null)
		ariaChecked=(store.selectable ? String(store.selected) : null)
		ariaLabel=(store.selectable ? store.accessibleLabel : null)
		tabIndex=(store.selectable ? 0 : -1)
		@click=pick
		@keydown=onkeydown
	>
		<div.spectrum-AssetCard-assetContainer>
			<div.spectrum-AssetCard-selectionOverlay>
			if store.showsIndicator
				<div.spectrum-AssetCard-selectionIndicator aria-hidden='true'>
					if store.selection == 'ordered'
						<span.spectrum-AssetCard-selectionOrder> store.shownOrder
					else
						# Spectrum's own markup: a checkbox in the corner badge. The card is the
						# control (it is the checkbox to a screen reader, and takes the click and
						# the keys), so this one only shows the state — out of the tab order and
						# the reading, and `inert` lets a click on it land on the card.
						<Checkbox.spectrum-AssetCard-checkbox
							checked=store.selected
							emphasized=yes
							hideLabel=yes
							label=store.accessibleLabel
							inert=yes
						>
			<Asset.spectrum-AssetCard-asset store=assetStore>
		<div.spectrum-AssetCard-header>
			<div.spectrum-AssetCard-title> store.title
			<div.spectrum-AssetCard-headerContent> store.detail
		<div.spectrum-AssetCard-content>
			<slot> store.content

connectStore(AssetCard, AssetCardStore)
