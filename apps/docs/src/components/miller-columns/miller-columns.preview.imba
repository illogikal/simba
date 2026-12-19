import { MillerColumns, MillerColumnsStore } from 'simba/miller-columns'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a MillerColumns for the docs from the playground's values (see
# miller-columns.docs.ts), carried into the tag by one MillerColumnsStore.
#
# The tree is supplied here rather than by the playground, which cannot edit a list of objects:
# three levels deep, so there is something to walk into and a third column to reach.
export tag MillerColumnsPreview
	prop values = {}
	prop styleText = ''

	store = MillerColumnsStore.create!

	#applied = {}

	get tree
		[
			{
				label: t('components.miller-columns.demo.projects')
				value: 'projects'
				kind: 'folder'
				children: [
					{
						label: t('components.miller-columns.demo.twentySix')
						value: '2026'
						kind: 'folder'
						children: [
							{ label: 'notes.md', value: 'notes', kind: 'file' }
							{ label: 'budget.xlsx', value: 'budget', kind: 'file' }
							{ label: 'cover.png', value: 'cover', kind: 'image' }
						]
					}
					{
						label: t('components.miller-columns.demo.twentyFive')
						value: '2025'
						kind: 'folder'
						children: [
							{ label: 'summary.pdf', value: 'summary', kind: 'file' }
						]
					}
				]
			}
			{
				label: t('components.miller-columns.demo.music')
				value: 'music'
				kind: 'folder'
				children: [
					{ label: 'theme.mp3', value: 'theme', kind: 'sound' }
					{ label: 'intro.mp3', value: 'intro', kind: 'sound' }
				]
			}
			{ label: 'readme.txt', value: 'readme', kind: 'file' }
		]

	def mount
		store.update({ items: tree, path: ['projects'] })

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<MillerColumns store=store style=styleText>
