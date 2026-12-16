import { AudioPlayer, AudioPlayerStore } from 'simba/audio-player'

# A three second tone kept with the docs, so the page has something to play without asking the
# network for it.
export const AUDIO_PLAYER_EXAMPLE = '/sounds/tone.wav'

# Renders an AudioPlayer for the docs from the playground's values (see audio-player.docs.ts),
# carried into the tag by one AudioPlayerStore.
export tag AudioPlayerPreview
	prop values = {}
	prop styleText = ''

	store = AudioPlayerStore.create!

	# the values as they were last pushed into the store: pushing them on every render would
	# drag the sound back to the start, because playback state lives in the store too
	#applied = ''

	def render
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update({ ...values, src: values.src or AUDIO_PLAYER_EXAMPLE })
		<self>
			<AudioPlayer store=store style=styleText>
