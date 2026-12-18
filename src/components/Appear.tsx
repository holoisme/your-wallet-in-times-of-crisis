import React, { useEffect, useState } from 'react';

interface AppearProps {
	children: React.ReactNode;
	duration?: number; // Transition duration in milliseconds
	delay?: number;    // Optional delay before starting in milliseconds
	className?: string;
	style?: React.CSSProperties;
}

export const Appear: React.FC<AppearProps> = ({
	children,
	duration = 350,
	delay = 0,
	className,
	style,
}) => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		// Wait for the next animation frame so the initial opacity: 0 renders first
		const frameId = requestAnimationFrame(() => {
			setIsVisible(true);
		});

		return () => cancelAnimationFrame(frameId);
	}, []);

	return (
		<div
			className={className}
			style={{
				opacity: isVisible ? 1 : 0,
				transition: `opacity ${duration}ms ease-out ${delay}ms`,
				...style,
			}}
		>
			{children}
		</div>
	);
};

export default Appear;
