import { useEffect, useState } from 'react';
import { useGame } from '../contexts/game';
import Button from './Button';

import { Backward02Icon } from '@sketchicon/hugeicons';
import { SketchIcon } from 'sketchicon';
import Static from '../assets/static.webp';

const GameOverScreen: React.FC<{}> = () => {
	const ctx = useGame();

	const rewindState = 2;

	const [state, setState] = useState(0);

	const [date, setDate] = useState(new Date(2020, 8, 11));

	useEffect(() => {
		if (state == rewindState) {
			setTimeout(() => {
				ctx.setChapter(4);
			}, 2000);

			const interval = setInterval(() => {
				setDate(oldDate => {
					const newDate = new Date(oldDate);
					newDate.setDate(newDate.getDate() - 60);
					return newDate;
				});
			}, 20);

			return () => clearInterval(interval);
		}
	}, [state]);

	return (
		<div className='flex flex-col items-center gap-2'>
			{
				state == 0 &&
				<>
					<div>
						so this is how it ends, huh
					</div>
					<Button onClick={() => setState(s => s + 1)}>
						yeah...
					</Button>
				</>
			}
			{
				state == 1 &&
				<>
					<div>
						maybe there's a strategy that could work
					</div>
					<div>
						if only we could go back in time to try that out
					</div>
					<Button onClick={() => setState(s => s + 1)}>
						let's go back in time
					</Button>
				</>
			}
			{
				state == rewindState &&
				<>
					<img
						src={Static}
						className='absolute top-0 left-0 right-0 bottom-0 w-full h-full opacity-10'
					/>

					<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col justify-center items-center'>
						<SketchIcon
							icon={Backward02Icon}
							size={128}
						/>
						{/* <div className='w-full md:w-64 flex justify-between items-center px-4'>
							<div className='flex-1'>
								{date.toLocaleDateString('en-EN', { month: 'long' })}
							</div>
							<div className='flex-1 text-center'>
								{date.toLocaleDateString('en-EN', { day: 'numeric' })}
							</div>
							<div className='flex-1 text-center'>
								{date.toLocaleDateString('en-EN', { year: 'numeric' })}
							</div>
						</div> */}
						<div>
							{date.toLocaleDateString('en-EN', { day: 'numeric', month: 'numeric', year: 'numeric' })}
						</div>
					</div>

					{/* <div>

					</div> */}
				</>
			}
		</div>
	);
};

export default GameOverScreen;