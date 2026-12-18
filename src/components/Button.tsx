import type { ReactNode } from 'react';

import { twMerge } from 'tailwind-merge';
// import ButtonImg from '../assets/button.png';
import ButtonImg from '../assets/button.webp';

interface ButtonProps {
	children?: ReactNode,
	className?: string,
	onClick?(): void
}

export default function Button(props: ButtonProps) {
	return (
		<button
			onClick={props.onClick}
			className={twMerge('px-8 py-5 relative cursor-pointer hover:scale-[107%] transition-all select-none', props.className)}
			style={{
				backgroundImage: `url(${ButtonImg})`,
				// backgroundSize: 'cover',
				backgroundSize: '100% 100%',
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat',
				// padding: '12px 24px',
				border: 'none',
				// borderRadius: '8px',
				// color: '#ffffff',
				// fontWeight: 'bold',
				// cursor: 'pointer',
				// textShadow: '0 1px 16px rgba(0, 0, 0, 0.2)', // Improves text readability
			}}
		>
			{/* <img
				src={ButtonImg}
				// className='absolute top-0 left-0 right-0 bottom-0 w-full h-full object-fill z-0 bg-blue-500'
				className='absolute top-0 left-0 right-0 bottom-0 z-0 bg-blue-500'
			/> */}
			{props.children}
		</button>
	)
}
