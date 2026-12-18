import { ReactNode, useEffect, useState } from 'react';
import Appear from '../components/Appear';
import Button from '../components/Button';
import GraphDisplay from '../components/GraphDisplay';
import StrategyDisplay from '../components/StrategyDisplay';
import StrategyExplanation from '../components/StrategyExplanation';
import { Strategy, useGame, Year } from '../contexts/game';
import { Notification, useNotifications } from '../contexts/notifications';

import Chart from '../assets/chart.webp';
import Newspaper from '../assets/newspaper.webp';
import DateDisplay from '../components/DateDisplay';
import GameOverScreen from '../components/GameOverScreen';
import { wait } from '../utils/animation';

// type StartingStock = {
// 	name: string,
// 	nb: number,
// 	price: number
// };

// const startingStocks: Record<Year, StartingStock[]> = {
// 	'2001': [{
// 		name: "AAL (Apple)",
// 		nb: 100,
// 		price: 10
// 	}],
// 	'2008': [{
// 		name: "AAL (Apple)",
// 		nb: 80,
// 		price: 180
// 	}],
// 	'2020': [{
// 		name: "AAL (Apple)",
// 		nb: 20,
// 		price: 1298
// 	}],
// };

const LearnMoreLinks: Record<Year, string> = {
	'2001': "https://en.wikipedia.org/wiki/Dot-com_bubble",
	'2008': "https://en.wikipedia.org/wiki/Subprime_mortgage_crisis",
	'2020': "https://en.wikipedia.org/wiki/COVID-19"
};

const Headlines: Record<Year, ReactNode> = {
	'2001': <>DOTCOM<br />APOCALYPSE</>,
	'2008': <>SUBPRIME<br />CRISIS</>,
	'2020': <>SARS-COV-2</>
};

const StockChapter: React.FC<{
	notifications: Notification[],
	predisasterText: ReactNode,
	postdisasterText: ReactNode,
	chooseStrategyButtonText: string,
	hold: boolean,
	year: Year,
	nextChapter: number
}> = (props) => {
	const ctx = useGame();

	const notifications = useNotifications();
	const [state, setState] = useState<'none' | 'horror-reveal' | 'choose-strategy' | 'graph' | 'game-over' | 'end' | 'happy-ending'>('none');
	const [strategy, setStrategy] = useState<Strategy>();

	useEffect(() => {
		const cancellationToken = { value: false };

		(async () => {
			if (!props.hold) {
				await wait(4000);

				await notifications.showAll(props.notifications, false, cancellationToken);

				await wait(1250);

				if (cancellationToken.value) return;
			}

			setState('horror-reveal');
		})();

		return () => {
			cancellationToken.value = true;
		};
	}, []);

	return (
		<main className='flex-1 flex flex-col justify-center items-center gap-8 relative'>

			{
				state == 'none' &&
				<>
					<DateDisplay year={props.year} />
					<div className='text-center text-xl'>
						{props.predisasterText}
					</div>
				</>
			}
			{
				state == 'horror-reveal' &&
				// <>
				// 	<div className='text-center'>
				// 		{props.postdisasterText}
				// 	</div>
				// 	<Button onClick={() => setState('choose-strategy')}>
				// 		{props.chooseStrategyButtonText}
				// 	</Button>
				// 	<div className='absolute left-0'>
				// 		<img src={Newspaper} className='left-16 w-44 -translate-y-16' />
				// 	</div>
				// 	<div className='absolute right-0'>
				// 		<img src={Chart} className='right-16 w-44 translate-y-16' />
				// 	</div>
				// </>
				<div className='flex flex-col md:flex-row justify-around items-center flex-1 w-full'>
					<a href={LearnMoreLinks[props.year]} target='_blank' className='block relative cursor-pointer transition-all hover:scale-105'>
						<img src={Newspaper} className='left-16 w-44 -translate-y-16' />
						<div className='absolute top-0 text-center w-full text-sm text-[#383b54]'>
							<div className='text-xl'>
								{Headlines[props.year]}
							</div>
							<div className='mt-1'>
								learn more
							</div>
						</div>
					</a>
					<div className='flex flex-col items-center gap-6'>
						<DateDisplay year={props.year} />
						<div className='text-center text-xl'>
							{props.postdisasterText}
						</div>
						<Button onClick={() => setState('choose-strategy')}>
							{props.chooseStrategyButtonText}
						</Button>
						{/* <Button onClick={() => setState('game-over')}>
							Game over
						</Button>
						<Button onClick={() => setState('happy-ending')}>
							happy ending
						</Button> */}
					</div>
					<div className=''>
						<img src={Chart} className='right-16 w-44 translate-y-16' />
					</div>
				</div>
			}
			{
				state == 'choose-strategy' &&
				<Appear className='flex flex-col items-center gap-4'>
					<div className='flex flex-col justify-center items-center md:flex-row gap-8'>
						<div className='flex flex-col items-center'>
							<div className='mb-3 text-center'>
								{/* choose a strategy */}
								<div>
									{
										props.year == '2001' &&
										"Famous billionaire Barren Wuffet says you should follow the upwards trends"
									}
									{
										props.year == '2008' &&
										"Famous author Kobert Riyosaki say you should sell everything as fast as possible"
									}
									{
										props.year == '2020' &&
										"You saw on TikTok that you should buy stuff when it gets cheap, probably a good idea"
									}
								</div>
								{
									props.hold &&
									<div className='text-xl my-8'>
										but would you follow that?
									</div>
								}
							</div>
							{
								props.hold ?
									<>
										<div>
											<StrategyDisplay
												title='Hold'
												strategy='hold'
												description='Do nothing'
												longDescription='Literally, do nothing. Just hold your current assets.'
												currentStrategy={strategy}
												setStrategy={setStrategy}
											/>
										</div>
									</> :
									<>
										<div>
											{
												props.year == '2001' &&
												<StrategyDisplay
													title='Hype chaser'
													strategy='hype-chaser'
													description='Follow the upwards trends'
													longDescription='Search the top 10 tickers with the greatest positive rate of change (momentum) over a time window. Liquidate assets that are not in the lead and buy new ones each first of the month.'
													currentStrategy={strategy}
													setStrategy={setStrategy}
												/>
											}
											{
												props.year == '2008' &&
												<StrategyDisplay
													title='Panic sell'
													strategy='panic-sell'
													description='Chaos, chaos!'
													longDescription='Sell as fast as possible'
													currentStrategy={strategy}
													setStrategy={setStrategy}
													imgClassName='-scale-100'
												/>
											}
											{
												props.year == '2020' &&
												<StrategyDisplay
													title='Buy the dip'
													strategy='buy-the-dip'
													description='Buy when stuff gets cheaper'
													longDescription='Buy stocks when the price drop (drawdown) over a time window exceeds a certain threshold. Hold until you reach a profit target.'
													currentStrategy={strategy}
													setStrategy={setStrategy}
													imgClassName='-scale-x-100'
												/>
											}
										</div>
									</>
							}
						</div>
						{/* <div className='w-28 h-px md:w-px bg-[#777777] md:h-28 self-center' />
						<div className=''>
							<div>
								your stocks
							</div>
							{
								startingStocks[props.year].map(stock => (
									<StockDisplay key={stock.name} title={stock.name} nb={stock.nb} price={stock.price} />
								))
							}
						</div> */}
					</div>
					{
						strategy != undefined &&
						<Button onClick={() => {
							setState('graph');
						}}>
							okay let's go
						</Button>
					}
				</Appear>
			}
			{
				state == 'graph' &&
				<Appear>
					<GraphDisplay year={props.year} strategy={strategy ?? 'hype-chaser'} onEnd={() => {
						if (props.hold) {
							if (props.year == '2020') {
								setState('happy-ending');
								return;
							}
							ctx.setChapter(props.nextChapter);
						} else {
							if (strategy != undefined) {
								ctx.addUsedStrategy(strategy);
							}
							if (props.year == '2020') {
								setState('game-over');
								return;
							}
							setState('end');
						}
					}} />
				</Appear>
			}
			{
				state == 'game-over' &&
				<GameOverScreen />
			}
			{
				state == 'end' &&
				<div className='flex flex-col items-center'>
					<StrategyExplanation strategy={strategy ?? 'hype-chaser'} />
					<Button onClick={() => ctx.setChapter(props.nextChapter)}>
						continue
					</Button>
				</div>
			}
			{
				state == 'happy-ending' &&
				<div className='flex flex-col items-center'>
					<div className='text-2xl mb-2'>
						Conclusion
					</div>
					<div className='text-center mb-5'>
						We started trading without accounting for the survivorship bias, which worked!
						{/* <br />This resulted in better than expected gains. */}
						<br />It was all fake though, so we removed the bias by applying the strategy to the SPY market index.
						{/* <br />To remove the bias, we applied our strategies on SPY, a market index. */}
						<br />That was <span className='text-red-500'>catastrophic</span>.
						{/* <br />This shows that active management strategies hold a bigger investment risk in times of crisis. */}
						<br />This shows that active management strategies are inefficient in times of crisis.
						{/* <br />Our returns were <span className='text-red-500'>visibly worse</span>. */}
						{/* <br /><br />We ended our story by trying a passive investment strategy: simply holding on to your assets, through the crises. */}
						<br /><br />We then tried a passive investment strategy: simply holding on to your assets throughout each crisis.
						<br />Holding the market index was the most successful!
					</div>
					<Button onClick={() => ctx.setChapter(props.nextChapter)}>
						awesome!
					</Button>
				</div>
			}
		</main >
	);
};

export default StockChapter;

// const StockDisplay: React.FC<{ title: string, nb: number, price: number }> = (props) => {
// 	return (
// 		<div className='text-sm'>
// 			<div className='text-lg'>
// 				{props.title} <span className='text-gray-500 text-sm'>
// 					<span>{props.nb}</span> stocks, {formatMoneyPrecise(props.price)} each
// 				</span>
// 			</div>
// 			{/* <div className='pl-2'>
// 				<span>{props.nb}</span> stocks, {formatMoneyPrecise(props.price)} each
// 			</div> */}
// 			{/* <div>
// 					Nb. of stocks: {props.nb}
// 				</div>
// 				<div>
// 					Stock price: {formatMoneyPrecise(props.price)}
// 				</div> */}
// 		</div>
// 	);
// };
