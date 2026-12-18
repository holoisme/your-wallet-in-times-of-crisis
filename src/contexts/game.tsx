import { createContext, ReactNode, useCallback, useContext, useRef, useState } from 'react';
import Chapter0 from '../chapters/Chapter0';
import Chapter1 from '../chapters/Chapter1';
import Chapter2 from '../chapters/Chapter2';
import Chapter3 from '../chapters/Chapter3';
import Chapter4 from '../chapters/Chapter4';
import Chapter5 from '../chapters/Chapter5';
import Chapter6 from '../chapters/Chapter6';
import Chapter7 from '../chapters/Credits';
import ScratchTransition from '../components/ScratchTransition';
import { useNotifications } from './notifications';

type GameContextInterface = {
	chapter: number,
	setChapter(chapter: number): void,

	time: Time,
	setTime(time: Time): void,

	money: Money,
	setMoney(money: Money): void,

	usedStrategies: Strategy[],
	addUsedStrategy(strat: Strategy): void,
}

type Time = null | Date | string;
type Money = null | number | string;
export type Year = '2001' | '2008' | '2020';

export type Strategy = 'hype-chaser' | 'buy-the-dip' | 'panic-sell' | 'hold'

export type Run = {
	dates: string[],
	stocks: Record<string, number[]>
}

const GameContext = createContext<GameContextInterface>(null!);

export function useGame() {
	return useContext(GameContext);
}

const GameContextProvider: React.FC<{ children?: ReactNode }> = ({ children }) => {
	const [chapter, setRawChapter] = useState(0);
	const [time, setTime] = useState<Time>(null);
	const [money, setMoney] = useState<Money>(null);
	const [usedStrategies, setUsedStrategies] = useState<Strategy[]>([]);
	const [isScratching, setIsScratching] = useState(false);

	const notifications = useNotifications();

	const destinationChapter = useRef(0);

	const setChapter = useCallback((chapterIndex: number) => {
		const chapter = chapters[chapterIndex];
		setTime(chapter.time);
		setMoney(chapter.money);
		setIsScratching(true);
		notifications.dismissAll();
		destinationChapter.current = chapterIndex;

		if (chapterIndex <= 3) {
			setUsedStrategies(strs => strs.slice(0, chapterIndex))
		}

		// setRawChapter(chapterIndex);
	}, []);

	const onScratchComplete = useCallback(() => {
		setIsScratching(false);
	}, []);

	const onScratchMidpoint = useCallback(() => {
		setRawChapter(destinationChapter.current);
	}, []);

	const addUsedStrategy = useCallback((_: Strategy) => {
		// setUsedStrategies(strs => [...strs, s]);
	}, []);

	return (
		<GameContext.Provider value={{ chapter, setChapter, time, setTime, money, setMoney, usedStrategies, addUsedStrategy }}>
			<GameContent />
			{/* <CalendarDisplay />
			<MoneyDisplay /> */}
			{/* <main className='flex-1'>
			</main> */}
			{children}
			<ScratchTransition
				isTransitioning={isScratching}
				color='#D0CCC7'
				// duration={5000}
				// color='#00000077'
				onComplete={onScratchComplete}
				onMidpoint={onScratchMidpoint}
			/>
		</GameContext.Provider>
	);
}

export default GameContextProvider;

// const CalendarDisplay: React.FC<{}> = () => {
// 	const time = useGame().time;

// 	if (time == null) {
// 		return null;
// 	}

// 	return (
// 		<div className='absolute top-1.5 left-3 text-xl'>
// 			{
// 				typeof time == 'string' ?
// 					time :
// 					time.toLocaleDateString('en-EN', { day: 'numeric', month: 'long', year: 'numeric' })
// 			}
// 		</div>
// 	);
// };

// const MoneyDisplay: React.FC<{}> = () => {
// 	const { money } = useGame();

// 	if (money == null) {
// 		return null;
// 	}

// 	return (
// 		<div className='absolute top-1.5 right-3 text-xl'>
// 			{
// 				typeof money == 'string' ?
// 					money :
// 					formatMoney(money)
// 			}
// 		</div>
// 	);
// };

const GameContent: React.FC<{}> = () => {
	const ctx = useGame();
	const Content = chapters[ctx.chapter].render;

	return (
		<>
			<Content />
		</>
	);
};

export type Chapter = {
	name: string;
	render: React.FC;
	time: Time,
	money: Money
}

export const chapters: Chapter[] = [
	{
		name: "Introduction",
		render: Chapter0,
		time: null,
		money: null,
	},

	{
		name: "Dotcom",
		render: Chapter1,
		time: new Date(2001, 3, 12),
		money: 1630295,
	},
	{
		name: "Subprime",
		render: Chapter2,
		time: new Date(2008, 7, 14),
		money: 630295,
	},
	{
		name: "Covid",
		render: Chapter3,
		time: new Date(2020, 3, 12),
		money: 30295,
	},

	{
		name: "Dotcom (Revised)",
		render: Chapter4,
		time: new Date(2001, 3, 12),
		money: 1630295,
	},
	{
		name: "Subprime (Revised)",
		render: Chapter5,
		time: new Date(2008, 7, 14),
		money: 2630295,
	},
	{
		name: "Covid (Revised)",
		render: Chapter6,
		time: new Date(2020, 3, 12),
		money: 3230295,
	},

	{
		name: "Credits",
		render: Chapter7,
		time: new Date(),
		money: "$∞",
	},
];
