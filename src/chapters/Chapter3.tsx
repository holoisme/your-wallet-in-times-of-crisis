import { ReactNode } from 'react';
import StockChapter from './StockChapter';

const Chapter3: React.FC<{ hold?: boolean, predisasterText?: ReactNode }> = ({ hold, predisasterText }) => {
	return (
		<StockChapter
			notifications={[
				{
					title: "Robert East",
					duration: 3000,
					message: "Dude I just got back from China"
				},
				{
					title: "Robert East",
					duration: 3000,
					message: "They have this pangolin-bat soup"
				},
				{
					title: "Robert East",
					duration: 3000,
					message: "I don't feel so good"
				}
			]}
			predisasterText={
				predisasterText ?? <>
					<div className='text-center'>
						Mmm.. it was very close this time… You are 🤮upper-middle class🤮 now
					</div>
					<div className='text-center'>
						You barely survived, but hopefully we will get a few years where nothing happens!
					</div>
				</>
			}
			postdisasterText={
				<>
					<div className='text-center'>
						oH COME ON! AGAIN???!!! The COVID pandemic just started!
					</div>
					<div className='text-center'>
						The markets are in shamble and economic growth is uncertain
					</div>
				</>
			}
			chooseStrategyButtonText={hold ? "let's choose a different strategy" : "let's choose a strategy"}
			hold={hold ?? false}
			year='2020'
			nextChapter={hold ? 7 : 4}
		/>
	);
};

export default Chapter3;
