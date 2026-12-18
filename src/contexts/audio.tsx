import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { Setter } from '../constants/Component';

type SoundInstance = {
	url: string,
	id?: string
}

type AudioContextInterface = {
	enabled: boolean,
	setEnabled: Setter<boolean>,

	play: (instance: SoundInstance) => void,
	remove: (id: string) => void,

	sounds: SoundInstance[]
}

const AudioContext = createContext<AudioContextInterface>(null!);

export function useAudio() {
	return useContext(AudioContext);
}

const AudioContextProvider: React.FC<{ children?: ReactNode }> = ({ children }) => {
	const [enabled, setEnabled] = useState(true);
	const [sounds, setSounds] = useState<SoundInstance[]>([]);

	const play = useCallback((instance: SoundInstance) => {
		if (!enabled) {
			return;
		}
		const id = instance.id ?? `${Math.random()}`;
		setSounds(sounds => [...sounds, { ...instance, id }]);
		return id;
	}, []);

	const remove = useCallback((id: string) => {
		setSounds(sounds => sounds.filter(s => s.id != id));
	}, []);

	return (
		<AudioContext.Provider value={{ enabled, setEnabled, play, remove, sounds }}>
			{children}
			{sounds.map(sound => <SoundInstance key={sound.id} instance={sound} />)}
		</AudioContext.Provider>
	);
}

export default AudioContextProvider;

const SoundInstance: React.FC<{ instance: SoundInstance }> = ({ instance }) => {
	const [audio] = useState(new Audio(instance.id));
	const ctx = useAudio();

	useEffect(() => {
		if (!ctx.enabled) {
			return;
		}

		audio.play();

		const onEnd = () => {
			if (instance.id) {
				ctx.remove(instance.id);
			}
		};

		audio.addEventListener('ended', onEnd);
		return () => {
			audio.removeEventListener('ended', onEnd);
		};
	}, []);

	useEffect(() => {
		if (!ctx.enabled) {
			audio.pause();
			if (instance.id) {
				ctx.remove(instance.id);
			}
		}
	}, [ctx.enabled]);

	return (
		<></>
	);
};
