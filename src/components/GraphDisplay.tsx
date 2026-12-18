import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { Run, Strategy, Year } from '../contexts/game';
import { formatMoneyPrecise, formatMoneyResult } from '../utils/money';
import Button from './Button';
import MovingLinesGraph from './MovingLinesGraph';

import NR1 from '../assets/chara/negative/r1.webp';
import NR2 from '../assets/chara/negative/r2.webp';
import NR3 from '../assets/chara/negative/r3.webp';
import NR4 from '../assets/chara/negative/r4.webp';

import GR1 from '../assets/chara/positive/r1.webp';
import GR2 from '../assets/chara/positive/r2.webp';
import GR3 from '../assets/chara/positive/r3.webp';
import GR4 from '../assets/chara/positive/r4.webp';

import comments from '../assets/comments.json' with { type: 'json' };
import Appear from './Appear';

import { Link04Icon } from '@sketchicon/hugeicons';
import { SketchIcon } from 'sketchicon';

import FH2001 from '../assets/holdings/holdings/dotcom_hold_holdings.json' with { type: 'json' };
import FBTD2001 from '../assets/holdings/holdings/dotcom_mean_rev_holdings.json' with { type: 'json' };
import FHC2001 from '../assets/holdings/holdings/dotcom_momentum_holdings.json' with { type: 'json' };
import FPS2001 from '../assets/holdings/holdings/dotcom_panic_sell_holdings.json' with { type: 'json' };

import H2001 from '../assets/holdings/spy_holdings/dotcom_spy_hold_holdings.json' with { type: 'json' };
import BTD2001 from '../assets/holdings/spy_holdings/dotcom_spy_mean_rev_holdings.json' with { type: 'json' };
import HC2001 from '../assets/holdings/spy_holdings/dotcom_spy_momentum_holdings.json' with { type: 'json' };
import PS2001 from '../assets/holdings/spy_holdings/dotcom_spy_panic_sell_holdings.json' with { type: 'json' };

import H2008 from '../assets/holdings/spy_holdings/subprime_spy_hold_holdings.json' with { type: 'json' };
import BTD2008 from '../assets/holdings/spy_holdings/subprime_spy_mean_rev_holdings.json' with { type: 'json' };
import HC2008 from '../assets/holdings/spy_holdings/subprime_spy_momentum_holdings.json' with { type: 'json' };
import PS2008 from '../assets/holdings/spy_holdings/subprime_spy_panic_sell_holdings.json' with { type: 'json' };

import H2020 from '../assets/holdings/spy_holdings/covid_spy_hold_holdings.json' with { type: 'json' };
import BTD2020 from '../assets/holdings/spy_holdings/covid_spy_mean_rev_holdings.json' with { type: 'json' };
import HC2020 from '../assets/holdings/spy_holdings/covid_spy_momentum_holdings.json' with { type: 'json' };
import PS2020 from '../assets/holdings/spy_holdings/covid_spy_panic_sell_holdings.json' with { type: 'json' };

const GoodReactions: string[] = [GR1, GR2, GR3, GR4];
const BadReactions: string[] = [NR1, NR2, NR3, NR4];

const allData = {
	'2001-fake-buy-the-dip': FBTD2001,
	'2001-fake-hype-chaser': FHC2001,
	'2001-fake-panic-sell': FPS2001,
	'2001-fake-hold': FH2001,

	'2001-buy-the-dip': BTD2001,
	'2001-hype-chaser': HC2001,
	'2001-panic-sell': PS2001,
	'2001-hold': H2001,

	'2008-buy-the-dip': BTD2008,
	'2008-hype-chaser': HC2008,
	'2008-panic-sell': PS2008,
	'2008-hold': H2008,

	'2020-buy-the-dip': BTD2020,
	'2020-hype-chaser': HC2020,
	'2020-panic-sell': PS2020,
	'2020-hold': H2020,
}

function computeAtIndex(stocks: Record<string, number[]>, index: number) {
	let money = 0;

	const keys = Object.keys(stocks);

	for (const k of keys) {
		money += stocks[k][index == -1 ? stocks[k].length - 1 : index];
	}

	return money;
}

const GraphDisplay: React.FC<{ year: Year, strategy: Strategy, onEnd?(): void }> = (props) => {
	const [index, setIndex] = useState(0);
	const [speed, setSpeed] = useState(900);
	const [ended, setEnded] = useState(false);
	const [fakeEnded, setFakeEnded] = useState<'before' | 'explanation' | 'after'>('before');

	const run: Run = useMemo(() => {
		if (fakeEnded != 'after' && props.strategy != 'hold' && props.year == '2001') {
			return allData[`${props.year}-fake-${props.strategy}`] satisfies Run;
		}

		const run = allData[`${props.year}-${props.strategy}`] satisfies Run;
		// if (run.stocks.all == undefined) {
		// 	const keys = Object.keys(run.stocks);
		// 	const l = run.stocks[keys[0]].length;
		// 	run.stocks.all = [...Array(l).keys()].map(index => (
		// 		keys.reduce((a, b) => {
		// 			// console.log(a, b);
		// 			return a + run.stocks[b][index];
		// 		}, 0)
		// 	));
		// }
		return run;
	}, [fakeEnded]);

	// function computeDelta(stocks: Record<string, number[]>) {
	// 	return computeAtIndex(stocks, -1) - computeAtIndex(stocks, 0);
	// }

	// for (const rkey of Object.keys(allData)) {
	// 	const r = allData[rkey as keyof typeof allData];
	// 	const start = computeAtIndex(r.stocks, 0);
	// 	const end = computeAtIndex(r.stocks, -1);

	// 	console.log(`${rkey}: starts with ${formatMoney(start)} and ends with ${formatMoney(end)} (delta: ${formatMoney(end - start)}) dates: ${r.dates[0]} to ${r.dates[r.dates.length - 1]}`)
	// }

	// console.log(run);

	const stockKeys = Object.keys(run.stocks);
	const length = run.stocks[stockKeys[0]].length;

	// useEffect(() => {
	// 	const interval = setInterval(() => {
	// 		setSpeed(i => Math.max(i * 0.866, 25));
	// 	}, 1000);

	// 	return () => clearInterval(interval);
	// }, []);

	useEffect(() => {
		// const min = 25;
		// if (min == speed) {
		// 	return;
		// }

		// setTimeout(() => {
		// 	// setSpeed(i => Math.max(i * 0.975, min));
		// 	setSpeed(i => Math.max(i - 30, min));
		// }, speed);
		const interval = setInterval(() => {
			setSpeed(i => Math.max(i * 0.6, 150));
		}, 850);

		return () => clearInterval(interval);
	}, []);



	useEffect(() => {
		// setIndex(i => Math.min(i + 1, length - 1));

		const interval = setInterval(() => {
			setIndex(i => Math.min(speed <= 175 ? i + 20 : speed <= 200 ? i + 4 : i + 1, length - 1));
		}, speed);

		return () => clearInterval(interval);
	}, [speed]);

	useEffect(() => {
		if (fakeEnded == 'explanation')
			return;
		if (index >= length - 1) {
			if (props.year == '2001' && props.strategy != 'hold' && fakeEnded == 'before') {
				setFakeEnded('explanation');
			} else {
				setEnded(true);
			}
		}
	}, [index, fakeEnded]);

	return (
		<div className='absolute flex md:pt-4 top-0 left-0 bottom-0 right-0 w-full h-full bg-dark z-100 md:justify-center mditems-stretch gap-4 md:px-2 flex-col md:flex-row'>
			<Sidebar
				year={props.year}
				hold={props.strategy == 'hold'}
				fakeEnding={props.year == '2001' && props.strategy != 'hold' && fakeEnded == 'before'}
			/>
			<div className='flex-1 flex flex-col w-full md:w-100'>
				<Graph index={index} speed={speed} run={run} />
			</div>
			<div className='text-light flex flex-col items-start md:w-32 overflow-hidden'>
				<div>
					Stocks
				</div>
				{
					Object.keys(run.stocks).map(stockKey => {
						const value = run.stocks[stockKey][index];

						if (value <= 0.0) {
							return <></>;
						}

						return (
							<div>
								<div>
									{stockKey}
								</div>
								<div className='text-sm text-gray-300'>
									{formatMoneyPrecise(value)}
								</div>
							</div>
						)
					})
				}
				{/* <div className='text-2xl'>
					{formatMoneyPrecise(1694823)}
				</div> */}
			</div>

			{
				ended &&
				<EndedScreen hold={props.strategy == 'hold'} onEnd={props.onEnd} year={props.year} run={run} />
			}

			{
				fakeEnded == 'explanation' &&
				<FakeEndedScreen hold={props.strategy == 'hold'} onEnd={() => {
					setFakeEnded('after');
					setIndex(0);
					setSpeed(500);
				}} year={props.year} run={run} />
			}
		</div>
	);
};

export default GraphDisplay;

const Sidebar: React.FC<{ year: Year, hold: boolean, fakeEnding: boolean }> = (props) => {
	const [reactionIndex, setReactionIndex] = useState(0);
	const [commentIndex, setCommentIndex] = useState(1);

	const list = props.fakeEnding || props.hold ? GoodReactions : BadReactions;

	const myComments = comments[props.year];

	useEffect(() => {
		const interval = setInterval(() => {
			setReactionIndex(i => (i + 1) % list.length);
		}, 2500);

		return () => clearInterval(interval);
	}, []);

	const commentsRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const interval = setInterval(() => {
			setCommentIndex(i => Math.min(i + 1, myComments.length));

			setTimeout(() => {
				commentsRef.current?.scrollTo({
					top: 10000,
					behavior: 'smooth'
				})
			}, 50);
		}, 2750);

		return () => clearInterval(interval);
	}, []);

	return (
		<div className='md:w-32 relative flex flex-col h-full'>
			<div ref={commentsRef} className='flex-1 overflow-y-scroll hide-scrollbar'>
				{
					myComments.slice(0, commentIndex).map(c => (
						<Appear key={c.title + c.message}>
							<div key={c.title + c.message} className='text-light mb-4 r'>
								<div className='text-sm'>
									{c.title}
								</div>
								<div className='text-xs'>
									{c.message}
								</div>
							</div>
						</Appear>
					))
				}
			</div>
			<div className=''>
				<img
					src={list[reactionIndex]}
					className='w-32 h-32'
				/>
			</div>
		</div>
	);
};

const EndedScreen: React.FC<{ hold: boolean, onEnd?(): void, year: Year, run: Run }> = (props) => {
	const [appeared, setAppeared] = useState(false);

	const start = computeAtIndex(props.run.stocks, 0);
	const end = computeAtIndex(props.run.stocks, -1);
	const delta = end - start;

	useEffect(() => {
		setTimeout(() => {
			setAppeared(true);
		}, 1);
	}, []);

	return (
		<>
			<div className={twMerge('absolute top-0 bottom-0 left-0 right-0 w-full h-full bg-black/50 opacity-0 transition-opacity', appeared && 'opacity-100')}>

			</div>

			<div className={twMerge('absolute bg-light text-dark rounded-lg p-4 self-center flex flex-col items-center scale-0', appeared && 'scale-100')}>
				{
					props.hold ?
						<>
							<div className='mb-2'>
								{
									({
										"2001": "wow this simple strategy somehow worked",
										"2008": "this worked! again!",
										"2020": "you didn't lose much",
									})[props.year]
								}
								{/* this worked?? */}
							</div>
							<div className={twMerge('text-green-600 text-3xl text-center mb-4', delta < 0 && "text-gray-600")}>
								{formatMoneyResult(delta)}
							</div>
							{
								props.year == '2020' &&
								<div className='my-2'>
									compared to the <span>-$292,908.81</span> you lost last time, that was okay!
								</div>
							}
						</> :
						<>
							<div className='mb-2'>
								well, what a bummer
							</div>
							<div className='text-red-500 text-3xl text-center mb-4'>
								{formatMoneyResult(delta)}
							</div>
						</>
				}
				<Button onClick={props.onEnd}>
					continue
				</Button>
			</div>
		</>
	);
};


const FakeEndedScreen: React.FC<{ hold: boolean, onEnd?(): void, year: Year, run: Run }> = (props) => {
	const [appeared, setAppeared] = useState(false);
	const [state, setState] = useState(0);

	useEffect(() => {
		setTimeout(() => {
			setAppeared(true);
		}, 1);
	}, []);

	const start = computeAtIndex(props.run.stocks, 0);
	const end = computeAtIndex(props.run.stocks, -1);
	const delta = end - start;

	const beforeExplanation = twMerge('absolute bg-light text-dark rounded-lg p-4 self-center flex flex-col items-center scale-0', appeared && 'scale-100');
	const inExplanation = twMerge('absolute top-0 left-0 right-0 bottom-0 w-full h-full bg-light text-dark rounded-lg p-4 self-center flex flex-col justify-center gap-3 items-center scale-0 text-center', appeared && 'scale-100');

	return (
		<>
			<div className={twMerge('absolute top-0 bottom-0 left-0 right-0 w-full h-full bg-black/50 opacity-0 transition-opacity', appeared && 'opacity-100')}>

			</div>

			{/* <div className={}> */}
			<div className={state == 0 ? beforeExplanation : inExplanation}>
				{
					state == 0 &&
					<>
						<div className='mb-2'>
							wow! that worked a lot
						</div>
						<div className='text-green-500 text-3xl text-center mb-4'>
							{/* +$1,632,320 */}
							{formatMoneyResult(delta)}
						</div>
						<div>
							that was all fake though, sorry
						</div>
						<Button onClick={() => setState(1)}>
							what do you mean?
						</Button>
					</>
				}
				{
					state == 1 &&
					<>
						<div className='mb-2'>
							there's this thing called <span className='text-red-500'>the survivorship bias</span>
						</div>
						<div className='w-3/4'>
							Our dataset only includes companies that are still trading to this day. In our simulation, investing in those companies guarantees that your stocks will not go to zero during the crisis, and will eventually go up! This is a clear illustration of the survivorship bias, a type of selection bias: had the company gone bankrupt, we would not have found it in the dataset, and we would not be able to simulate its timecourse in the first place.
						</div>
						<div>
							<a className='flex items-center gap-1 self-center justify-center text-sm bg-dark text-light rounded-lg px-1 py-0.5' href={`https://github.com/epfl-ada/ada2026-ada-2026-project-group-51/blob/main/explanations/survivorship-bias.md`} target='_blank'>
								<div>
									<SketchIcon
										icon={Link04Icon}
									/>
								</div>
								<div>
									in-depth analysis
									{/* See full analysis on why this doesn't work */}
								</div>
							</a>
						</div>
						{/* <div>
							we'll rerun the simulation using an index that isn't affected by the survivorship bias... good luck!
						</div> */}
						<Button onClick={() => setState(s => s + 1)}>
							oh man...
						</Button>
					</>
				}
				{
					state == 2 &&
					<>
						<div>
							we'll rerun the simulation using an index that isn't affected by the survivorship bias... good luck!
						</div>
						<Button onClick={props.onEnd}>
							🤞
						</Button>
					</>
				}
			</div>
		</>
	);
};


// function generateRandomNoise() {
// 	const l = 4 * 365;
// 	// const l = 1 * 10;
// 	const a: number[] = Array(l);
// 	for (let i = 0; i < l; i++) {
// 		a[i] = (Math.random() * 100);
// 	}
// 	return a;
// }

const Graph: React.FC<{ index: number, speed: number, run: Run }> = ({ index, speed, run }) => {
	const date = new Date(run.dates[Math.min(index, run.dates.length)]);

	// date.setDate(date.getDate() + index);

	const [height, setHeight] = useState(220);

	const container = useRef<HTMLDivElement>(null);

	useLayoutEffect(() => {
		if (container.current) {
			setHeight(container.current.clientHeight);
		}
	}, []);

	const money = useMemo(() => {
		let money = 0;

		const keys = Object.keys(run.stocks);

		for (const k of keys) {
			money += run.stocks[k][index];
		}

		return money;
	}, [index, run.stocks]);

	// const t = 22 + speed / 100;
	// const t = 22 + speed / 10;

	return (
		<div className='md:rounded-lg bg-light flex-1 relative flex flex-col'>
			{/* <div className='absolute top-0 left-0 right-0 text-center'> */}
			<div className='flex justify-between px-2 pt-0.5 pb-1'>
				<div className='text-lg'>
					{date.toLocaleDateString('en-EN', { day: 'numeric', month: 'long', year: 'numeric' })}
				</div>
				<div className='text-lg'>
					{formatMoneyPrecise(money)}
				</div>
			</div>
			<div ref={container} className='flex-1'>
				<MovingLinesGraph
					data={run.stocks}
					currentIndex={index}
					height={height}
					animationDuration={speed}
					// step={t}
					step={32}
				/>
			</div>
		</div>
	);
};
