
import { useEffect, useMemo, useRef, useState } from "react";
import { getKeyColor } from '../utils/animation';
import { formatMoney } from '../utils/money';

type MovingLinesGraphProps = {
	data: Record<string, number[]>;
	currentIndex: number;
	height: number;
	step?: number;
	animationDuration?: number;
};

export default function MovingLinesGraph({ data, currentIndex, height, step = 32, animationDuration = 500 }: MovingLinesGraphProps) {
	const [plotWidth, setPlotWidth] = useState(0);
	const initialized = useRef(false);

	const rulerWidth = 88;
	const topPadding = 12;
	const bottomPadding = 12;
	const lineCount = 5;

	const keys = Object.keys(data);
	const firstKey = keys[0];

	const index = Math.max(0, Math.min(currentIndex, data[firstKey].length - 1));
	// const visibleData: Record<string, number[]> = {}; // Object.keys(data).map(key => data[key].slice(0, index + 1));
	// let minValue = Infinity; // Math.min(...visibleData);
	// let maxValue = -Infinity; // Math.max(...visibleData);

	// const startIndex = 0;
	const cutOffIndex = Math.max(0, index - 32);

	// for (const k of keys) {
	// 	for (let i = cutOffIndex; i < Math.min(data[k].length, index + 1); i++) {
	// 		minValue = Math.min(minValue, data[k][i]);
	// 		maxValue = Math.max(maxValue, data[k][i]);
	// 	}
	// }

	// const range = maxValue - minValue || 1;


	const [minValue, maxValue, range] = useMemo(() => {
		let minValue = Infinity; // Math.min(...visibleData);
		let maxValue = -Infinity; // Math.max(...visibleData);
		for (const k of Object.keys(data)) {
			// for (let i = 0; i < data[k].length; i++) {
			// 	minValue = Math.min(minValue, data[k][i]);
			// 	maxValue = Math.max(maxValue, data[k][i]);
			// }
			for (let i = cutOffIndex; i < Math.min(data[k].length, index + 1); i++) {
				minValue = Math.min(minValue, data[k][i]);
				maxValue = Math.max(maxValue, data[k][i]);
			}
		}
		console.log(minValue, maxValue);

		const range = maxValue - minValue || 1;

		return [minValue, maxValue, range];
	}, [data, cutOffIndex, index]);

	const graphHeight = height - topPadding - bottomPadding;
	const centerX = plotWidth / 2;

	const ticks = useMemo(() => {
		return Array.from({ length: lineCount }, (_, i) => {
			const ratio = i / (lineCount - 1);

			return {
				value: maxValue - ratio * range,
				y: topPadding + ratio * graphHeight,
			};
		});
	}, [maxValue, range, graphHeight]);

	const getY = (value: number) => topPadding + ((maxValue - value) / range) * graphHeight;

	const paths = useMemo(() => {
		const paths: Record<string, string> = {};

		for (const k of keys) {
			// const d = visibleData[k];

			const d = data[k];

			const p: string[] = [];

			for (let i = cutOffIndex; i < Math.min(d.length, index + 1); i++) {
				const value = d[i];

				const x = i * step;
				const y = getY(value);

				// if (i != 0 && i < cutOffIndex)
				// 	return "";

				if (y <= 0.0) continue;

				p.push(`${i == cutOffIndex ? "M" : "L"} ${x} ${y}`);
			}

			paths[k] = p.join(" ");

			// paths[k] = d.map((value, i) => {
			// 	i -= cutOffIndex;

			// 	if (i < 0)
			// 		return;

			// 	const x = i * step;
			// 	const y = getY(value);

			// 	// if (i != 0 && i < cutOffIndex)
			// 	// 	return "";

			// 	if (y <= 0.0)
			// 		return "";

			// 	return `${i == 0 ? "M" : "L"} ${x} ${y}`;
			// }).join(" ");
		}

		return paths;
	}, [step, index, minValue, maxValue, graphHeight]);

	const translateX = centerX - index * step;

	useEffect(() => {
		if (plotWidth > 0) {
			initialized.current = true;
		}
	}, [plotWidth]);

	// if (!data.length) return null;

	// const currentY = getY(data[index]);
	const currentYs = keys.map(key => {
		const value = data[key][index];
		return { key, y: getY(value), value };
	});

	return (
		<div style={{ height }} className="flex w-full h-full select-none">
			<div style={{ width: rulerWidth }} className="relative shrink-0">
				{ticks.map((tick, i) => (
					<span
						key={i}
						style={{
							position: "absolute",
							top: tick.y,
							right: 8,
							transform: "translateY(-50%)",
						}}
						className="text-xs tabular-nums text-gray-500"
					>
						{/* {tick.value.toFixed(0)} */}
						{formatMoney(Math.round(tick.value))}
					</span>
				))}
			</div>

			<div
				className="relative flex-1 overflow-hidden"
				ref={(node) => {
					if (node) {
						const width = node.getBoundingClientRect().width;
						setPlotWidth((previous) =>
							previous === width ? previous : width
						);
					}
				}}
			>
				{
					plotWidth > 0 && (
						<>
							<svg className="absolute inset-0" width="100%" height={height}>
								{
									ticks.map((tick, i) => (
										<line key={i} x1="0" x2="100%" y1={tick.y} y2={tick.y} stroke="#998888" strokeWidth="1" />
									))
								}
							</svg>

							{
								keys.map(key => (
									<svg className="absolute inset-0" width="100%" height={height} key={key}>
										<g
											style={{
												transform: `translateX(${translateX}px)`,
												transition: initialized.current
													? `transform ${animationDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`
													: "none",
											}}
										>
											<path d={paths[key]} fill="none" stroke={getKeyColor(key)} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
										</g>
									</svg>
								))
							}

							{
								currentYs.map(({ key, y, value }) => (
									value <= 0.0 ?
										<></> :
										<div
											key={key}
											className="absolute h-1.5 w-1.5 rounded-full border"
											style={{ left: centerX - 3, top: y - 3, backgroundColor: getKeyColor(key) }}
										/>
								))
							}
						</>
					)
				}
			</div>
		</div>
	);
}
