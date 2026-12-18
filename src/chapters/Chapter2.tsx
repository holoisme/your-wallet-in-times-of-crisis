import { ReactNode } from 'react';
import StockChapter from './StockChapter';

const Chapter2: React.FC<{ hold?: boolean, predisasterText?: ReactNode }> = ({ hold, predisasterText }) => {
	return (
		<StockChapter
			notifications={[
				{
					title: "Robert East",
					duration: 3000,
					message: "Dude I got this loan"
				},
				{
					title: "Robert East",
					duration: 3000,
					message: "they didn't ask for anything"
				},
				{
					title: "Robert East",
					duration: 3000,
					message: "I'm gonna live the vida loca!! #YOLO"
				}
			]}
			predisasterText={
				predisasterText ?? <>
					<div className='text-center'>
						Phew, it's finally done! But at least you're still rich!
					</div>
					<div className='text-center'>
						What's a little crisis gonna do to a nepo white rich man in America :)
					</div>
				</>
			}
			postdisasterText={
				<>
					<div className='text-center'>
						Not again… The SUBPRIME bubble just burst!
					</div>
					<div className='text-center'>
						People can't pay their loans, and the market is going to take a huge hit.
					</div>
					<div className='text-center'>
						Your wallet is really going to hate this.
					</div>
					{/* <div className='text-center'>
						Let's shake things up this time!
					</div> */}
				</>
			}
			chooseStrategyButtonText={hold ? "let's choose a different strategy" : "let's choose a strategy"}
			hold={hold ?? false}
			year='2008'
			nextChapter={hold ? 6 : 3}
		/>
	);
};

export default Chapter2;
