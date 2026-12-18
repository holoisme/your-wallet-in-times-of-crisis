import { ChartDownIcon, Link04Icon } from '@sketchicon/hugeicons';
import { SketchIcon } from 'sketchicon';

import { ReactNode } from 'react';

import Fedor from '../assets/credits/fedor.webp';
import Ferdinand from '../assets/credits/ferd.webp';
import Killian from '../assets/credits/killian.webp';
import Yasser from '../assets/credits/yasser.webp';
import Youssef from '../assets/credits/youssef.webp';

const Chapter7: React.FC<{}> = () => {
	return (
		<main className='flex-1 flex flex-col items-center justify-center'>
			<div className='text-4xl'>
				Your Wallet in Times of Crisis{" "}
				<SketchIcon
					icon={ChartDownIcon}
					size={36}
					roughness={1.5}
					strokeWidth={1.5}
					color="#1f1f1f"
					className='inline'
				/>
			</div>
			<div>
				Credits
			</div>

			<div className='flex flex-col md:flex-row mt-8 gap-2'>
				<Person
					src={Ferdinand}
					name='Ferdinand'
					description={
						<>
							<div>
								strategies impl.
							</div>
							<div>
								analysis
							</div>
							<div>
								explanations
							</div>
						</>
					}
				/>
				<Person
					src={Killian}
					name='Killian'
					description={
						<>
							<div>
								strategies impl.
							</div>
							<div>
								analysis
							</div>
							<div>
								explanations
							</div>
						</>
					}
				/>
				<Person
					src={Fedor}
					name='Fedor'
					description={
						<>
							<div>
								data cleaning
							</div>
							<div>
								code overview
							</div>
							<div>
								monte carlo sim.
							</div>
						</>
					}
				/>
				<Person
					src={Youssef}
					name='Youssef'
					description={
						<>
							<div>
								made this webapp
							</div>
							<div>
								results visualization
							</div>
							{/* <div>
								original sim. code
							</div> */}
						</>
					}
				/>
				<Person
					src={Yasser}
					name='Yasser'
					description={
						<>
							<div>
								data analysis notebook
							</div>
							<div>
								organization
							</div>
							<div>
								cute drawings
							</div>
						</>
					}
				/>
			</div>
			<div className='text-center mt-4 text-sm mb-1.5'>
				webapp inspired by Nicky Case
			</div>
			<div>
				<div className='flex justify-center items-center'>
					<a className='flex items-center gap-1 self-center justify-center text-sm bg-dark text-light rounded-lg px-1 py-0.5' href={`https://github.com/epfl-ada/ada2026-ada-2026-project-group-51/blob/main/results.ipynb`} target='_blank'>
						<div>
							<SketchIcon
								icon={Link04Icon}
							/>
						</div>
						<div>
							check our analysis notebook!
						</div>
					</a>
				</div>
				{/* <a href='https://github.com/epfl-ada/ada2026-ada-2026-project-group-51/blob/main/results.ipynb' target='_blank'>
					checkout our analysis notebook!
				</a> */}
			</div>
		</main>
	);
};

export default Chapter7;

const Person: React.FC<{
	src: any,
	name: string,
	description: ReactNode
}> = (props) => {
	return (
		<div>
			<img
				src={props.src}
				className='w-32 h-32'
			/>
			<div className='text-center -mt-3 text-lg'>
				{props.name}
			</div>
			<div className='text-center -mt-0.5 text-sm'>
				{props.description}
			</div>
		</div>
	);
};
