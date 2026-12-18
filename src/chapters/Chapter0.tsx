import { useEffect, useState } from 'react';
import Button from '../components/Button';
import { useGame } from '../contexts/game';

import Chara2 from '../assets/chara/entrepreneur.webp';
import Chara1 from '../assets/chara/first.webp';
import Chara4 from '../assets/chara/party.webp';
import Chara3 from '../assets/chara/rich.webp';

const charas = [Chara1, Chara2, Chara3, Chara4];

const Chapter0: React.FC<{}> = () => {
	const ctx = useGame();
	const [state, setState] = useState(0);

	const maxState = 3;

	useEffect(() => {
		if (state == 1) {
			ctx.setTime(new Date(2000, 1, 16));
		}

		if (state == 2) {
			ctx.setMoney(1632211);
		}
	}, [state]);

	return (
		<main className='flex-1 flex flex-col justify-center items-center gap-4 px-8'>
			<div className='flex flex-col items-center gap-4 transition-all'>
				<div className='text-xl'>
					{
						state == 0 &&
						"Hey that's you!"
					}
					{
						state == 1 &&
						"You are a very successful entrepreneur from the 2000s."
					}
					{
						state == 2 &&
						"You are handsome, white and RICH!!!"
					}
					{
						state == 3 &&
						"You invest, you buy, you party... what a life!"
					}
				</div>
				<img
					src={charas[state]}
					className='w-36 h-48 object-cover'
				/>
			</div>
			<div>
				<Button onClick={() => {
					if (state < maxState) {
						setState(s => s + 1);
					} else {
						ctx.setChapter(1);
					}
				}} className='px-12'>
					{
						state == 0 &&
						"that's me!"
					}
					{
						state == 1 &&
						"heck yeah!"
					}
					{
						state == 2 &&
						"so rich!"
					}
					{
						state == 3 &&
						"that's great"
					}
				</Button>
			</div>
		</main>
	);
};

export default Chapter0;
