import { AssetList, AssetListItem, AssetListStore } from 'simba/asset-list'
import { t } from '../../i18n/index'

# the same drawn landscape the asset page uses, so the docs need no picture from anywhere
const PICTURE = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2090%22%3E%3Crect%20width%3D%22120%22%20height%3D%2290%22%20fill%3D%22%239ad1e8%22/%3E%3Crect%20y%3D%2258%22%20width%3D%22120%22%20height%3D%2232%22%20fill%3D%22%235b8f5a%22/%3E%3Ccircle%20cx%3D%2292%22%20cy%3D%2222%22%20r%3D%2212%22%20fill%3D%22%23ffe9a8%22/%3E%3C/svg%3E'

# Renders an AssetList for the docs from the playground's values (see asset-list.docs.ts),
# carried into the tag by one AssetListStore.
#
# A list has no content of its own: the rows are its children. These four stand in for an
# app's, with a folder open to show that its rows are the rows inside it.
export tag AssetListPreview
	prop values = {}
	prop styleText = ''

	store = AssetListStore.create!

	get rows
		[
			t("components.asset-list.demo.report")
			t("components.asset-list.demo.photos")
			t("components.asset-list.demo.picture")
			t("components.asset-list.demo.track")
		]

	def render
		store.update(values)
		const names = rows
		<self.docs-AssetListDemo>
			<AssetList store=store style=styleText>
				<AssetListItem label=names[0] kind='file' selectable=store.selectable>
				<AssetListItem label=names[1] kind='folder' expanded selectable=store.selectable>
					<AssetListItem label=names[2] kind='image' src=PICTURE selectable=store.selectable>
				<AssetListItem label=names[3] kind='sound' selectable=store.selectable selected=store.selectable>
