import tryParseNumber from "@/lib/tryParseNumber"
import { useEffect, useMemo, useState } from "react"

const OPERATOR = [
	"+",
	"-",
	"*",
	"/"
] as const satisfies string[]

type OperatorType = (typeof OPERATOR)[number]

function isOperator(value : string): value is OperatorType {
	return (OPERATOR as readonly string[]).includes(value)
}

function executeCalculation(firstNumber : number, secondNumber : number, operator : OperatorType): number {
	switch (operator) {
		case "+":
			return firstNumber + secondNumber
		case "-":
			return firstNumber - secondNumber
		case "*":
			return firstNumber * secondNumber
		case "/":
			return firstNumber / secondNumber
		default:
			throw new TypeError(`invalid operator "${operator}"!\noperator must be one of these :\n ${OPERATOR}`)
	}
}

export default function CalculatorPage() {
	const [sequence, setSequence] = useState<(number | OperatorType)[]>([])
	const [error, setError] = useState<string | null>(null)
	const [result, setResult] = useState<number | null>(0)
	const [display, setDisplay] = useState<string>("")

	useEffect(() => {
		setDisplay(
			error ? error :
			result ? result.toString() :
			sequence.join("")
		)
	}, [sequence, error, result])

	const handleCalculate = () => {
		setError(null)
		let acc : number = 0

		for (const val of sequence) {
			if (typeof val === "number") {
				acc += val
			}
		}

		setResult(acc)
	}

	const clearAll = () => {
		setSequence([])
		setError(null)
		setResult(null)
	}

	const handleClick = (value : number | string) => {
		if (tryParseNumber(value) && value as number < 10) {
			setSequence(prev => [...prev, value as number])
			return
		}

		switch (value as string) {
			case "+":
			case "-":
			case "*":
			case "/":
				setSequence(prev => [...prev, value as OperatorType])
				break

			case "=":
				handleCalculate()
				break

			case "clear":
				clearAll()
				break

			case "back":
				setSequence(prev => prev.slice(0, -1))
				break

			default:
				console.warn(`wth is this? : ${value}`);
		}
		return
	}

	const handleType = (e : React.KeyboardEvent<HTMLDivElement>) => {
		console.log(e);
		
		switch (e.key.toLowerCase()) {
			case "shift":
				break
			case "backspace":
				handleClick("back")
				break
			case "escape":
				handleClick("clear")
				break
			case "=":
			case "enter":
				handleClick("=")
				break
			default:
				handleClick(e.key)
		}
	}

	return (
		<section className="flex flex-col gap-4">
			<div tabIndex={0} onKeyDown={handleType} className="border p-3">
				<div className="min-h-[2em] border p-2">
					{display}
				</div>

				<div className="grid grid-cols-3 gap-2">
					{Array.from({ length : 10 }).map((_, index) => (
						<div key={9 - index} className="border" onClick={() => {
							setSequence(prev => [...prev, 9 - index])
						}}>
							{9 - index}
						</div>
					))}
					{[...OPERATOR, "=", "clear"].map((oper) => (
						<div key={oper} className="border" onClick={() => handleClick(oper)}>
							{oper}
						</div>
					))}
				</div>
			</div>
		</section>
	)
}