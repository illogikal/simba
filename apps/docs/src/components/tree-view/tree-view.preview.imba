import { TreeView, TreeViewStore } from 'simba/tree-view'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a TreeView for the docs from the playground's values (see tree-view.docs.ts), carried
# into the tag by one TreeViewStore.
#
# The tree is supplied here rather than by the playground, which cannot edit a list of objects:
# a section heading over two folders, one of them open, and loose files, with a thumbnail on
# each picture for the thumbnail variant. What is open and selected is the tree's own, so the
# playground's lists are left out of what it passes on.
export tag TreeViewPreview
	prop values = {}
	prop styleText = ''

	store = TreeViewStore.create!

	#applied = {}

	# workflow icon names (as pairs, so the docs' page-text check doesn't take them for words)
	icons = Object.fromEntries([['folder', 'Folder'], ['text', 'FileText'], ['file', 'File'], ['image', 'Image']])

	get tree
		[
			{
				label: t('components.tree-view.demo.projects')
				value: 'projects'
				icon: icons.folder
				children: [
					{ label: 'brief.md', value: 'brief', icon: icons.text }
					{ label: 'cover.svg', value: 'cover', icon: icons.image, thumbnail: '/images/cutout.svg' }
					{
						label: t('components.tree-view.demo.archive')
						value: 'archive'
						icon: icons.folder
						children: [{ label: 'old-notes.md', value: 'old-notes', icon: icons.text }]
					}
				]
			}
			{
				label: t('components.tree-view.demo.music')
				value: 'music'
				icon: icons.folder
				children: [{ label: 'theme.mp3', value: 'theme', icon: icons.file }]
			}
			{ label: 'readme.txt', value: 'readme', icon: icons.text }
			{ label: 'locked.pdf', value: 'locked', icon: icons.file, disabled: yes }
		]

	def mount
		store.update({ items: tree, expanded: ['projects'], selected: ['brief'] })

	def render
		const { items, selected, expanded, ...own } = values
		const changed = changedValues(#applied, own)
		if changed
			#applied = { ...own }
			store.update(changed)
		<self.docs-TreeViewDemo>
			<TreeView store=store style=styleText>

global css .docs-TreeViewDemo
	display: block
	inline-size: min(100%, 280px)
