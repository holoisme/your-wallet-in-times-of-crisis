import { CircleIcon, GithubIcon, Home03Icon } from '@sketchicon/hugeicons';
import { SketchIcon } from 'sketchicon';
import { twMerge } from 'tailwind-merge';
import { Setter } from '../constants/Component';
import { chapters, useGame } from '../contexts/game';

const AudioButton: React.FC<{}> = () => {
	// const ctx = useAudio();
	return (
		<div className=''>
		</div>
		// <div onClick={() => {
		// 	ctx.setEnabled(e => !e);
		// }} className='flex gap-1.5 items-center cursor-pointer select-none'>
		// 	<SketchIcon
		// 		icon={ctx.enabled ? VolumeHighIcon : VolumeOffIcon}
		// 		size={42}
		// 		roughness={1.5}
		// 		strokeWidth={1.5}
		// 		className='text-light'
		// 	/>
		// 	{ctx.enabled ? "On" : "Off"}
		// </div>
	);
};

const GithubButton: React.FC<{}> = () => {
	return (
		<div>
			<a href='https://github.com/epfl-ada/ada2026-ada-2026-project-group-51' target='_blank'>
				<SketchIcon
					icon={GithubIcon}
					size={42}
					roughness={1.5}
					strokeWidth={1.5}
					className='text-light'
				/>
			</a>
		</div>
	);
};

export default function NavigationFooter() {
	return (
		<footer className='bg-[#222222] text-light p-1.5 flex justify-between'>
			<AudioButton />
			<div className='flex'>
				Youssef Laraki, Yasser Bennani, Killian Didierjean, Ferdinand Chiu and Fedor Mitirev
			</div>
			<GithubButton />
		</footer>
	)
}

// 0. Introduction
// 1. 2001: dotcom crash # strategy 1
// 2. 2008: subprime crash # strategy 2
// 3. 2020: covid # strategy 3
// 4. 2001: dotcom crash # hold
// 5. 2008: subprime crash # hold
// 6. 2020: covid # hold
// 7. Credits

export function GameNavigationFooter(props: { setTitleScreen: Setter<boolean> }) {
	const ctx = useGame();

	return (
		<footer className='bg-[#222222] text-light p-1.5 flex justify-between' style={{ zIndex: 9999 }}>
			<AudioButton />
			<div className='flex gap-2 items-center'>

				<SketchIcon
					onClick={() => {
						props.setTitleScreen(true);
					}}
					icon={Home03Icon}
					size={32}
					roughness={1.5}
					strokeWidth={1.5}
					className={"text-light cursor-pointer"}
				/>
				<div className='w-px h-full bg-[#444444]'>

				</div>
				{
					chapters.map((_, ch) => {
						const active = ctx?.chapter == ch;

						return (
							<div onClick={() => {
								ctx?.setChapter(ch);
							}} className='relative select-none cursor-pointer'>
								<SketchIcon
									icon={CircleIcon}
									size={42}
									roughness={1.5}
									strokeWidth={1.5}
									className={twMerge("rounded-full", active ? 'bg-light text-dark' : 'text-light')}
								/>
								<div className={twMerge('absolute top-0.5 left-1/2 bottom-0 text-sm -translate-x-1/2', active ? "text-dark" : "text-light")}>
									{ch}
								</div>
							</div>
						);
					})
				}
			</div>
			<GithubButton />
		</footer>
	)
}
