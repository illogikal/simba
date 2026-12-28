/**
 * A sound's waveform as a row of bars: how loud each stretch of it gets, from 0 to 1. The
 * AudioPlayer draws these over its scrubber (`waveform`). Worked out in the browser from the
 * sound itself — fetched, decoded by Web Audio, and boiled down to `count` numbers — so nothing
 * has to be prepared on a server, and kept per address so a sound is decoded once.
 *
 * A sound the browser can't fetch (another site without CORS) or decode gives no bars, and the
 * player simply goes without.
 */

/** The loudest sample in each of `count` equal stretches, across every channel, scaled so the
 * loudest stretch is 1. A silent sound is all zeros, not a division by nothing. */
export function peaksOf(channels: readonly Float32Array[], count: number): number[] {
	const length = Math.max(0, ...channels.map((c) => c.length));
	const n = Math.max(1, Math.floor(count));
	const peaks = new Array<number>(n).fill(0);
	if (!length) return peaks;
	for (let bar = 0; bar < n; bar++) {
		const from = Math.floor((bar * length) / n);
		const to = Math.max(from + 1, Math.floor(((bar + 1) * length) / n));
		let peak = 0;
		for (const channel of channels) {
			for (let i = from; i < to && i < channel.length; i++) {
				const v = Math.abs(channel[i] ?? 0);
				if (v > peak) peak = v;
			}
		}
		peaks[bar] = peak;
	}
	const top = Math.max(...peaks);
	return top > 0 ? peaks.map((p) => p / top) : peaks;
}

const kept = new Map<string, Promise<number[]>>();

/** The bars for the sound at `url`, or [] when it can't be had. Fetched and decoded once. */
export function loadPeaks(url: string, count = 96): Promise<number[]> {
	const key = `${count} ${url}`;
	let found = kept.get(key);
	if (!found) {
		found = decode(url, count).catch(() => {
			kept.delete(key); // a network error: try again next time
			return [];
		});
		kept.set(key, found);
	}
	return found;
}

async function decode(url: string, count: number): Promise<number[]> {
	const g = globalThis as unknown as {
		OfflineAudioContext?: new (channels: number, length: number, rate: number) => BaseAudioContext;
	};
	if (!url || !g.OfflineAudioContext) return [];
	const res = await fetch(url);
	if (!res.ok) return [];
	const data = await res.arrayBuffer();
	// an offline context decodes without asking to play anything, so no autoplay rule applies
	const context = new g.OfflineAudioContext(1, 1, 44100);
	const buffer = await context.decodeAudioData(data);
	const channels: Float32Array[] = [];
	for (let c = 0; c < buffer.numberOfChannels; c++) channels.push(buffer.getChannelData(c));
	return peaksOf(channels, count);
}
