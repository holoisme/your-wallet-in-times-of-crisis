import { Year } from '../contexts/game';


// const DateDisplay: React.FC<{ date: Date }> = ({ }) => {
const DateDisplay: React.FC<{ year: Year }> = ({ year }) => {
	return (
		<div className='self-center items-centerp py-0.5 px-2 text-sm rounded-md bg-black/10'>
			{
				({
					'2001': new Date(2001, 3, 12),
					'2008': new Date(2008, 7, 14),
					'2020': new Date(2020, 3, 12),
				})[year].toLocaleDateString('en-EN', { day: 'numeric', month: 'long', year: 'numeric' })
			}
		</div>
	);
};

export default DateDisplay;

// {
// 	name: "Dotcom",
// 		render: Chapter1,
// 			time: new Date(2001, 3, 12),
// 				money: 1630295,
// 	},
// {
// 	name: "Subprime",
// 		render: Chapter2,
// 			time: new Date(2008, 7, 14),
// 				money: 630295,
// 	},
// {
// 	name: "Covid",
// 		render: Chapter3,
// 			time: new Date(2020, 3, 12),
// 				money: 30295,
// 	},
