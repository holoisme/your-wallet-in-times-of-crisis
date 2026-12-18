import { useEffect, useRef } from 'react';

const ScratchTransition = ({
	isTransitioning,
	onMidpoint,
	onComplete,
	color = '#222222',
	duration = 700,
	strokeWidth = 32
}: {
	isTransitioning: boolean,
	onMidpoint: () => void,
	onComplete: () => void,
	color?: string,
	duration?: number,
	strokeWidth?: number
}) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (!isTransitioning) return;

		const canvas = canvasRef.current;

		if (canvas == null)
			return;

		const ctx = canvas.getContext('2d');

		if (ctx == null)
			return;

		const dpr = window.devicePixelRatio || 1;
		const width = window.innerWidth;
		const height = window.innerHeight;
		canvas.width = width * dpr;
		canvas.height = height * dpr;
		ctx.scale(dpr, dpr);

		const points: { x: number, y: number }[] = [];
		const step = strokeWidth * 0.55;
		const maxDist = width + height;
		let direction = 1;

		for (let d = -strokeWidth; d <= maxDist + strokeWidth; d += step) {
			const x1 = Math.max(0, d - height);
			const y1 = d - x1;
			const x2 = Math.min(width, d);
			const y2 = d - x2;

			const jitter1 = (Math.random() - 0.5) * 18;
			const jitter2 = (Math.random() - 0.5) * 18;

			if (direction === 1) {
				points.push({ x: x1 + jitter1, y: y1 - jitter1 });
				points.push({ x: x2 + jitter2, y: y2 - jitter2 });
			} else {
				points.push({ x: x2 + jitter2, y: y2 - jitter2 });
				points.push({ x: x1 + jitter1, y: y1 - jitter1 });
			}
			direction *= -1;
		}

		const drawPathSlice = (endIndex: number) => {
			if (endIndex < 1) return;
			ctx.beginPath();
			ctx.moveTo(points[0].x, points[0].y);
			for (let i = 1; i <= endIndex; i++) {
				ctx.lineTo(points[i].x, points[i].y);
			}
			ctx.stroke();
		};

		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.lineWidth = strokeWidth;
		ctx.strokeStyle = color;

		let startTime: DOMHighResTimeStamp | null = null;
		let midpointTriggered = false;
		let animationFrameId: number;
		const halfDuration = duration / 2;

		const animate = (timestamp: DOMHighResTimeStamp) => {
			if (!startTime) startTime = timestamp;
			const elapsed = timestamp - startTime;

			ctx.clearRect(0, 0, width, height);

			if (elapsed <= halfDuration) { // phase 1
				const progress = elapsed / halfDuration;
				const currentPoint = Math.floor(progress * (points.length - 1));
				ctx.globalCompositeOperation = 'source-over';
				drawPathSlice(currentPoint);
			} else if (elapsed <= duration) { // phase 2
				if (!midpointTriggered) {
					midpointTriggered = true;
					if (onMidpoint) onMidpoint();
				}

				const eraseProgress = (elapsed - halfDuration) / halfDuration;
				const erasePoint = Math.floor(eraseProgress * (points.length - 1));

				ctx.globalCompositeOperation = 'source-over';
				ctx.fillStyle = color;
				ctx.fillRect(0, 0, width, height);

				ctx.globalCompositeOperation = 'destination-out';
				drawPathSlice(erasePoint);
			} else {
				ctx.clearRect(0, 0, width, height);
				if (onComplete) onComplete();
				return;
			}

			animationFrameId = requestAnimationFrame(animate);
		};

		animationFrameId = requestAnimationFrame(animate);

		return () => cancelAnimationFrame(animationFrameId);
	}, [isTransitioning, color, duration, strokeWidth, onMidpoint, onComplete]);

	if (!isTransitioning) return null;

	return (
		<canvas
			ref={canvasRef}
			style={{
				position: 'fixed',
				inset: 0,
				width: '100vw',
				height: '100vh', // ish
				pointerEvents: 'none',
				zIndex: 9998,
			}}
		/>
	);
};

export default ScratchTransition;
