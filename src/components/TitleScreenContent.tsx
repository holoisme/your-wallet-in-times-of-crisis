import { ChartDownIcon, HandIcon } from '@sketchicon/hugeicons';
import { SketchIcon } from 'sketchicon';
import { Setter } from '../constants/Component';
import Button from './Button';

export default function TitleScreenContent(props: { setTitleScreen: Setter<boolean> }) {
	// const notifications = useNotifications();
	return (
		<div className='flex-1 h-full flex flex-col justify-center items-center text-center'>
			<a href='https://github.com/holoisme/your-wallet-in-times-of-crisis/' target='_blank' className='block absolute top-3'>
				<div className='flex gap-2 items-center text-light bg-dark rounded-full px-2  text-sm py-0.5 transition-all hover:scale-[105%]'>
					<SketchIcon
						icon={HandIcon}
						size={20}
					/>
					Human made
					{/* No AI used for this web app */}
				</div>
			</a>
			{/* <div className='flex gap-2 items-center border-b rounded-full mb-16 px-2 absolute top-4 text-sm py-1'>
				<SketchIcon
					icon={HandIcon}
					size={20}
				/>
				No AI has been used
			</div> */}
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
				{/* <SketchIcon
					icon={Wallet01Icon}
					size={32}
					roughness={1.5}
					strokeWidth={1.5}
					color="#1f1f1f"
					className='inline'
				/> */}
			</div>
			<div className='text-gray-500 mb-6'>
				{/* This <b>is</b> financial advice */}
				This may or may not be financial advice
			</div>

			<Button className='' onClick={() => {
				// notifications.show({
				// 	title: "Robert East",
				// 	message: "Dude have you seen this???",
				// 	duration: 2000
				// })
				props.setTitleScreen(false);
			}}>
				Let's start!
			</Button>
		</div>
	)
}
