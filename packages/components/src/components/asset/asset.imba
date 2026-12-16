# All of the Asset's styles: Spectrum's asset CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './asset.styles'
import { AssetStore } from './asset.store'
import { connectStore } from '../../lib/store-tag'

export * from './asset.store'

# Spectrum asset: what a thing looks like before you open it — a picture of it, or the drawing
# of a file or a folder when there is no picture. All of its data lives in an AssetStore
# (asset.store.imba):
#
#   <Asset src='/photos/boat.jpg' label='A boat at dawn'>
#   <Asset kind='folder'>
#   <Asset kind='file'>
#
# It fills the box it is given, so the box decides how big it is. On a card that box is the
# card's own; on its own, give it a size.
export tag Asset
	# The two drawings are Spectrum's own, in its proportions: a page corner for a file, a tab
	# for a folder. Each is two paths, a fill and an outline, so a theme can colour them apart.
	def fileDrawing
		<svg.spectrum-Asset-file viewBox='0 0 128 128' aria-hidden=(store.accessibleLabel ? 'false' : 'true')>
			<path.spectrum-Asset-fileBackground d='M24,126c-5.5,0-10-4.5-10-10V12c0-5.5,4.5-10,10-10h61.5c2.1,0,4.1,0.8,5.6,2.3l20.5,20.4c1.5,1.5,2.4,3.5,2.4,5.7V116c0,5.5-4.5,10-10,10H24z'>
			<path.spectrum-Asset-fileOutline d='M113.1,23.3L92.6,2.9C90.7,1,88.2,0,85.5,0H24c-6.6,0-12,5.4-12,12v104c0,6.6,5.4,12,12,12h80c6.6,0,12-5.4,12-12V30.4C116,27.8,114.9,25.2,113.1,23.3z M90,6l20.1,20H92c-1.1,0-2-0.9-2-2V6z M112,116c0,4.4-3.6,8-8,8H24c-4.4,0-8-3.6-8-8V12c0-4.4,3.6-8,8-8h61.5c0.2,0,0.3,0,0.5,0v20c0,3.3,2.7,6,6,6h20c0,0.1,0,0.3,0,0.4V116z'>

	def folderDrawing
		<svg.spectrum-Asset-folder viewBox='0 0 32 32' aria-hidden=(store.accessibleLabel ? 'false' : 'true')>
			<path.spectrum-Asset-folderBackground d='M3,29.5c-1.4,0-2.5-1.1-2.5-2.5V5c0-1.4,1.1-2.5,2.5-2.5h10.1c0.5,0,1,0.2,1.4,0.6l3.1,3.1c0.2,0.2,0.4,0.3,0.7,0.3H29c1.4,0,2.5,1.1,2.5,2.5v18c0,1.4-1.1,2.5-2.5,2.5H3z'>
			<path.spectrum-Asset-folderOutline d='M29,6H18.3c-0.1,0-0.2,0-0.4-0.2l-3.1-3.1C14.4,2.3,13.8,2,13.1,2H3C1.3,2,0,3.3,0,5v22c0,1.6,1.3,3,3,3h26c1.7,0,3-1.4,3-3V9C32,7.3,30.7,6,29,6z M31,27c0,1.1-0.9,2-2,2H3c-1.1,0-2-0.9-2-2V7h28c1.1,0,2,0.9,2,2V27z'>

	<self.isn-Asset.spectrum-Asset>
		if store.isImage
			<img.spectrum-Asset-image src=store.src alt=(store.accessibleLabel or '')>
		elif store.shownKind == 'folder'
			folderDrawing!
		else
			fileDrawing!

connectStore(Asset, AssetStore)
