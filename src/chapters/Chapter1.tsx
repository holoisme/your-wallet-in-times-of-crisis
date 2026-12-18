import StockChapter from './StockChapter';

const Chapter1: React.FC<{ hold?: boolean }> = ({ hold }) => {
	return (
		<StockChapter
			notifications={[
				{
					title: "Robert East",
					duration: 3000,
					message: "Bro I think I'm done"
				},
				{
					title: "Robert East",
					duration: 3000,
					message: "I bought this domain mean-monkey.com"
				},
				{
					title: "Robert East",
					duration: 3000,
					message: "It doesn't work anymore??"
				}
			]}
			predisasterText={
				<>
					<div className='text-center'>
						Everything is going well, the US of A is at its peak.
					</div>
					<div className='text-center'>
						Nothing bad can ever happen to you…
					</div>
				</>
			}
			postdisasterText={
				<>
					<div className='text-center'>
						Oh. Oh. Okay this might be a problem..
					</div>
					<div className='text-center'>
						The DOTCOM bubble is bursting! Investors were too optimistic about the Internet it seems...
					</div>
					<div className='text-center'>
						Your wallet is probably not going to like this market crash.
					</div>
				</>
			}
			chooseStrategyButtonText={hold ? "let's choose a different strategy" : "let's choose a strategy"}
			hold={hold ?? false}
			year='2001'
			nextChapter={hold ? 5 : 2}
		/>
	);
};

export default Chapter1;
