import { useEffect, useState } from "react";

export function useIsMobile() {
	const getIsMobile = () => {
		// Prefer touch detection
		// const hasTouch =
		// 	typeof window !== "undefined" &&
		// 	("ontouchstart" in window ||
		// 		navigator.maxTouchPoints > 0 ||
		// 		navigator.maxTouchPoints > 0);

		// Fallback screen heuristic
		const smallScreen = window.innerWidth <= 768;

		// Fallback user agent (least reliable – but good backup)
		const userAgent = navigator.userAgent.toLowerCase();
		const uaMobile =
			/mobile|android|iphone|ipad|ipod|blackberry|mini|windows\sce|palm/i.test(
				userAgent
			);

		return smallScreen || uaMobile;
	};

	const [isMobile, setIsMobile] = useState(getIsMobile);

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(getIsMobile());
		};
		window.addEventListener("resize", handleResize);

		return () => window.removeEventListener("resize", handleResize);
	}, []);

	return isMobile;
}

export function isAndroid() {
	const userAgent = navigator.userAgent.toLowerCase();
	return /android/i.test(
		userAgent
	);
}
