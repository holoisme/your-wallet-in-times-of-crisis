import Strings from './strings';

export async function wait(ms: number) {
	return new Promise(resolve => setTimeout(resolve, ms));
}


export function getKeyColor(key: string) {
	const colors = ["#f87171", "#fb923c", "#fbbf24", "#facc15", "#a3e635", "#4ade80", "#34d399", "#2dd4bf", "#22d3ee", "#38bdf8", "#60a5fa", "#818cf8", "#a78bfa", "#c084fc", "#e879f9", "#f472b6", "#fb7185", "#a8a29e"];
	const idx = Strings.stringToHash(key) % colors.length;
	return colors[idx];
}

