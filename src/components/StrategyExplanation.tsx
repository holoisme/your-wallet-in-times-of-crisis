import { Link04Icon } from '@sketchicon/hugeicons';
import { SketchIcon } from 'sketchicon';
import { Strategy } from '../contexts/game';

const StrategyExplanation: React.FC<{ strategy: Strategy }> = ({ strategy }) => {
	if (strategy == 'hold')
		return null;

	return (
		<div className=''>
			<div className='text-center'>
				{
					strategy == 'hype-chaser' &&
					<div>
						<div className='text-2xl'>
							{/* Why chasing the hype <span className='text-red-500'>does not work</span> in times of crisis */}
							Why you should <span className='text-red-500'>never</span> chase the hype in times of crisis
						</div>
						<div>
							By "hype-chasing", you are looking at high performing stocks, and assuming they will continue to perform. Of course, previous winners are not guaranteed to keep winning.<br />
							Conversely, when markets recover after a prolonged decline, stocks that previously performed poorly can suddenly outperform previous winners.
							{/* By "hype-chasing", you are looking at high performing stocks, and assuming they will continue to perform. But when markets recover after a prolonged decline, stocks that previously performed poorly can suddenly outperform previous winners. */}
						</div>
					</div>
				}
				{
					strategy == 'buy-the-dip' &&
					<div>
						<div className='text-2xl'>
							Why you should <span className='text-red-500'>never</span> buy the dip in times of crisis
							{/* Why buying the dip <span className='text-red-500'>does not work</span> in times of crisis */}
						</div>
						<div>
							You are catching a falling knife. You buy a falling stock, with no guarantee that it will come back to pre-crash value in time, if ever. You are also selling when reaching a profit target, thus potentially missing even bigger returns.
						</div>
					</div>
				}
				{
					strategy == 'panic-sell' &&
					<div>
						<div className='text-2xl'>
							Why you should <span className='text-red-500'>never</span> panic sell your stocks in times of crisis
							{/* Why coin flipping <span className='text-red-500'>does not work</span> in times of crisis */}
						</div>
						<div>
							You are trying to time the market. You might think that you sold your stocks before the big crash, and managed to avoid the worst to come. In reality, you have no guarantee that this is the case. You are not only gambling that you missed the worst market day, but also that you buy back at the time the market corrects itself, to profit from the increase.
						</div>
					</div>
				}
			</div>
			<div className='my-4 flex justify-center items-center'>
				<a className='flex items-center gap-1 self-center justify-center text-sm bg-dark text-light rounded-lg px-1 py-0.5' href={`https://github.com/epfl-ada/ada2026-ada-2026-project-group-51/blob/main/explanations/${strategy}.md`} target='_blank'>
					<div>
						<SketchIcon
							icon={Link04Icon}
						/>
					</div>
					<div>
						in-depth analysis
					</div>
				</a>
			</div>
		</div>
	);
};

export default StrategyExplanation;