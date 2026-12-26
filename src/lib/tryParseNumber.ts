export default function tryParseNumber(value: unknown): number | null {
	if (typeof value === 'number') {
		return Number.isFinite(value) ? value : null
	}

	if (typeof value !== 'string' || value.trim() === '') {
		return null
	}

	const parsed = Number(value)
	return Number.isFinite(parsed) ? parsed : null
}