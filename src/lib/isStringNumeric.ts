export default function isStringNumeric(value : string) : boolean {
	if (value.trim() === "") {
		return false
	}
	return Number.isFinite(Number(value))
}