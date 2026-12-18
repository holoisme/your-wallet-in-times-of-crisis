import { twMerge } from 'tailwind-merge';
import ButtonFilledImg from '../assets/button-long-filled.png';
import ButtonImg from '../assets/button-long.png';
import { Setter } from '../constants/Component';
import { Strategy, useGame } from '../contexts/game';

const StrategyDisplay: React.FC<{ title: string, description: string, longDescription: string, strategy: Strategy, currentStrategy: Strategy | undefined, setStrategy: Setter<Strategy | undefined>, imgClassName?: string }> = (props) => {
	const ctx = useGame();
	const selected = props.strategy == props.currentStrategy;

	const disabled = ctx.usedStrategies.includes(props.strategy);

	return (
		<div onClick={() => {
			if (!disabled) {
				props.setStrategy(props.strategy);
			}
		}} className={twMerge('relative mb-2 px-5 py-2 transition-all isolate md:w-96', selected ? "text-light" : "hover:scale-110", disabled ? "opacity-30" : "cursor-pointer")}>
			<img src={selected ? ButtonFilledImg : ButtonImg} className={twMerge('absolute top-0 left-0 bottom-0 right-0 w-full h-full -z-1 object-fill', props.imgClassName)} />
			<div className='text-lg z-10'>
				{props.title}
			</div>
			{
				selected &&
				<div className='text-sm -mt-1.5'>
					{props.longDescription}
					{/* {
						selected ?
							props.longDescription :
							props.description
					} */}
				</div>
			}
		</div>
	);
};

export default StrategyDisplay;