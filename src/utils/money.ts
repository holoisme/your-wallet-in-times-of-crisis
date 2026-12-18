
const formatterWhole = new Intl.NumberFormat('en-US', {
	style: 'currency',
	currency: 'USD',
	trailingZeroDisplay: 'stripIfInteger',
	// minimumFractionDigits: 2
	// minimumFractionDigits: 0, // This suffices for whole numbers, but will
	// print 2500.10 as $2,500.1
	// maximumFractionDigits: 0, // Causes 2500.99 to be printed as $2,501
});

const formatterPrecise = new Intl.NumberFormat('en-US', {
	style: 'currency',
	currency: 'USD',
	trailingZeroDisplay: 'auto',
	minimumFractionDigits: 2
	// minimumFractionDigits: 0, // This suffices for whole numbers, but will
	// print 2500.10 as $2,500.1
	// maximumFractionDigits: 0, // Causes 2500.99 to be printed as $2,501
});

export function formatMoney(n: number) {
	return formatterWhole.format(n);
}

export function formatMoneyResult(n: number) {
	return (n > 0 ? "+" : "") + formatterWhole.format(n);
}

export function formatMoneyPrecise(n: number) {
	return formatterPrecise.format(n);
}
