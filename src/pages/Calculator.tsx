import isStringNumeric from "@/lib/isStringNumeric"
import { useState } from "react"

const OPERATORS = [
	"+",
	"-",
	"*",
	"/"
] as const satisfies string[]

const BUTTONS = [
	"",
	"",
	"C",
	"CE",
	7,
	8,
	9,
	"/",
	4,
	5,
	6,
	"*",
	1,
	2,
	3,
	"-",
	0,
	".",
	"=",
	"+"
] as const satisfies (string | number)[]

type Operator = (typeof OPERATORS)[number]

type SequenceItem = Operator | number | "."

function isOperator(value : any): value is Operator {
	return (OPERATORS as readonly string[]).includes(value)
}

function executeOperation(a: number, b: number, operator: Operator): number | string {
    switch (operator) {
        case "+": return a + b
        case "-": return a - b
        case "*": return a * b
        case "/": return (a === 0 || b === 0) ? "Cannot divide by zero" : a / b
        default:
            throw new TypeError(`invalid operator: ${String(operator)}`)
    }
}

function calculateSequences(sequence: SequenceItem[]): number | string {
    let total = 0
    let oper : Operator | null = null
    let currentText = ""

    const apply = (): string | null => {
        if (currentText === "") return null

        const current = Number(currentText)
        currentText = ""

        if (!oper) {
            total = current
            return null
        }

        const result = executeOperation(total, current, oper)
        if (typeof result === "string") return result

        total = Number(result.toPrecision(12))
        return null
    }

    for (const item of sequence) {
        if (item === ".") {
            if (!currentText.includes(".")) currentText = (currentText || "0") + "."
        } else if (typeof item === "number") {
            currentText += String(item)
        } else {
            const error = apply()
            if (error) return error

            oper = item
        }
    }

    return apply() ?? total
}

export default function CalculatorPage() {
	const [sequence, setSequence] = useState<SequenceItem[]>([])
	const [result, setResult] = useState<number | null>(null)
	const [error, setError] = useState<string | null>(null)
	const display = sequence.length > 0
    ? sequence.join("")
    : (error ?? result ?? "...")

	const handleCalculate = () => {
		if (sequence.length === 0) return
	
		const functionResult = calculateSequences(sequence)
	
		setSequence([])
		setError(null)
		setResult(null)
	
		if (typeof functionResult === "string") setError(functionResult)
		else setResult(functionResult)
	}

	const addSequenceItem = (value: any) => {
		setError(null)

		if (value === ".") {
			const currentNumber = sequence.slice(sequence.map(isOperator).lastIndexOf(true) + 1)
			if (currentNumber.includes(".")) return

			if (sequence.length === 0) setResult(null)
			setSequence(prev => [...prev, "."])
			return
		}
	
		if (isOperator(value)) {
			if (sequence.length === 0 && result !== null) {
				setSequence([result, value])
				setResult(null)
				return
			}

			const lastItem = sequence.at(-1)

			if (isOperator(lastItem) && lastItem === value) {
				return
			}

			if (isOperator(lastItem)) {
				setSequence(prev => [...prev.slice(0, -1), value])
				return
			}

			setSequence(prev => [...prev, value])
			return
		}
	
		if (typeof value === "number" || isStringNumeric(value)) {
			if (sequence.length === 0) setResult(null)
	
			setSequence(prev => [...prev, value])
			return
		}
	
		console.warn("unknown item :", value)
	}

	const removeLastSequenceItem = () => {
		if (result) {
			clearAll()
		}

		setSequence(prev => prev.slice(0, -1))
	}

	const clearAll = () => {
		setSequence([])
		setResult(null)
		setError(null)
	}

	const handleButtonInput = (value : any) => {
		switch (true) {
			case isOperator(value):
			case typeof value === "number" || isStringNumeric(value):
				addSequenceItem(value)
				break
			case value === "C":
				clearAll()
				break
			case value === "=":
				handleCalculate()
				break
			case value === ".":
				addSequenceItem(value)
				break
			case value === "CE":
				removeLastSequenceItem()
				break
			default:
				console.warn("unknown input :", value)
				break
		}
	}

	const handleKeyDown = (e : React.KeyboardEvent<HTMLDivElement>) => {
		if (isStringNumeric(e.key)) {
			handleButtonInput(Number(e.key))
			return
		}

		switch (e.key.toLowerCase()) {
			case "escape":
				handleButtonInput("C")
				break
			case "backspace":
				handleButtonInput("CE")
				break
			case "enter":
				handleButtonInput("=")
				break
			case ".":
			case "+":
			case "-":
			case "*":
			case "/":
				handleButtonInput(e.key)
			default:
				break
		}
	}

	return (
		<section className="flex flex-col gap-4" tabIndex={0} onKeyDown={handleKeyDown}>
			<div className="border p-2 rounded-lg">
				{display}
			</div>

			<div className="grid grid-cols-4 gap-1">
				{BUTTONS.map((button, index) => (
					<div key={`button-${index}-${button}`} className="border p-1 rounded-lg text-center select-none" onClick={() => handleButtonInput(button)}>
						{button}
					</div>
				))}
			</div>
		</section>
	)
}