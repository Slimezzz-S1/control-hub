import CopyButton from "@/components/CopyButton"
import { ComponentProps, ReactNode, useEffect, useMemo, useRef, useState } from "react"
import Select from "react-select"
import { twMerge } from "tailwind-merge"
import morseCodeJson from "@/constants/morse-code.json"
import { animate } from "animejs"
import useMergedRefs from "@/lib/useMergedRefs"

const morseCode : Record<string, string> = morseCodeJson

interface Cipher {
	name : string
	label : string
	Component : ReactNode
	description? : string
}

const ciphers = [
	{
		name : "caesar-cipher",
		label : "Caesar Cipher",
		Component : <CaesarCipher />
	},
	{
		name : "vigenere-cipher",
		label : "Vigenère Cipher",
		Component : <VigenereCipher />
	},
	{
		name : "morse-code",
		label : "Morse Code",
		Component : <MorseCode />
	},
	{
		name : "railway-cipher",
		label : "Railway Cipher",
		Component : <RailwayCipher />
	}
] as const satisfies Cipher[]

export const CIPHERS = ciphers.map((cipher) => cipher.name)
export type CipherType = (typeof CIPHERS)[number]

export default function CipherPage() {
	const [selectedCipher, setSelectedCipher] = useState<CipherType>("caesar-cipher")

	return (
		<section className="flex flex-col gap-4">
			<Select
				options={ciphers}
				value={ciphers.find((c) => c.name === selectedCipher)}
				onChange={(option) => {
					if (option) setSelectedCipher(option.name)
				}}
				isMulti={false}
			/>

			{ciphers.find((cipher) => cipher.name === selectedCipher)?.Component}
		</section>
	)
}


interface ResultProps extends ComponentProps<"div"> {
	result : string
}

function Result({ result, className, ...rest } : ResultProps) {
	return (
		<div className={twMerge("border p-3 rounded-lg", className)} {...rest}>
			<p className="text-2xl font-bold">
				result :
			</p>

			<p className="text-2xl min-h-[1.5em]">
				{result}
			</p>

			<CopyButton textToCopy={result} />
		</div>
	)
}

interface ErrorProps extends ComponentProps<"div"> {
	errorText : string | string[]
}

function Error({ errorText, className, ref, ...rest } : ErrorProps) {
	const rootRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		if (!rootRef.current) return

		animate(rootRef.current, {
			opacity : ["0", "1"],
			y : ["-100%", "0"],
			duration : 600,
			ease : "outExpo"
		})
	}, [])

	return (
		<div ref={useMergedRefs([rootRef, ref])} className={twMerge("border-2 rounded-lg border-red-500 p-2", className)} {...rest}>
			{typeof errorText === "string" ? (
				<p>
					{errorText}
				</p>
			) : (
				<ol className="list-decimal ml-4 flex flex-col">
					{errorText.map((error, index) => (
						<li key={"error-" + index}>
							{error}
						</li>
					))}
				</ol>
			)}
		</div>
	)
}

function CaesarCipher() {
	const [text, setText] = useState<string>("")
	const [shift, setShift] = useState<number>(0)
	const result = useMemo<string>(() => {
		return [...text].map((char) => {
			if (!/^[A-Za-z]+$/.test(char)) return char
			
			const char_offset = char === char.toLowerCase() ? 97 : 65
			return String.fromCharCode(((char.charCodeAt(0) - char_offset + shift) % 26) + char_offset)
		}).join("")
	}, [text, shift])

	return (
		<div className="flex flex-col gap-4">
			<div className="border flex flex-col rounded-lg p-3 gap-2">
				<p className="text-2xl font-bold">
					input
				</p>

				<input className="border rounded-lg px-2 py-1" type="text" value={text} onInput={(e) => setText(e.currentTarget.value)} />

				<input className="border rounded-lg px-2 py-1" type="number" value={shift} onInput={(e) => setShift(Number(e.currentTarget.value))} />
			</div>

			<Result result={result} />
		</div>
	)
}

function VigenereCipher() {
	const [text, setText] = useState<string>("")
	const [rowAmountword, setrowAmountword] = useState<string>("")
	const [error, setError] = useState<string | null>("")
	const [includeNonCharacters, setIncludeNonCharacters] = useState<boolean>(false)
	const result = useMemo<string>(() => {
		setError(null)

		let rowAmountwordIndex : number = 0
		let result : string = ""

		if (!rowAmountword) {
			setError("the row amount is empty!")
			return ""
		}

		if (rowAmountword.length < 2) {
			setError("the row amount must be at least 2 characters long!")
			return ""
		}

		if (!/^[A-Za-z]+$/.test(rowAmountword)) {
			setError("the row amount contains illegal character!")
			return ""
		}
		
		for (const char of text) {
			if (!/^[A-Za-z]+$/.test(char)) {
				result += char
				if (includeNonCharacters) {
					rowAmountwordIndex += 1
				}
				continue
			}

			const char_offset = char === char.toLowerCase() ? 97 : 65
			result += String.fromCharCode(((char.charCodeAt(0) - char_offset + rowAmountword[rowAmountwordIndex % rowAmountword.length].toUpperCase().charCodeAt(0) - 65) % 26) + char_offset)
			rowAmountwordIndex += 1
		}

		return result
	}, [text, rowAmountword, includeNonCharacters])

	return (
		<div className="flex flex-col gap-4">
			<div className="border flex flex-col rounded-lg p-3 gap-2">
				<p className="text-2xl font-bold">
					input
				</p>

				<input className="border rounded-lg px-2 py-1" type="text" value={text} onInput={(e) => setText(e.currentTarget.value)} />

				<input className="border rounded-lg px-2 py-1" type="text" value={rowAmountword} onInput={(e) => setrowAmountword(e.currentTarget.value)} />

				<button className="border" onClick={() => setIncludeNonCharacters(!includeNonCharacters)}>
					include non characters?
				</button>
			</div>

			<Result result={result} />

			{error && <Error errorText={error} />}
		</div>
	)
}

function MorseCode() {
	const [text, setText] = useState<string>("")
	const result = useMemo<string>(() => {
		return [...text].map((char) => {
			if (char === " ") return "/"

			if (/^[A-Za-z0-9@"/'+=:&()!?,.]+$/.test(char)) return morseCode[char.toLowerCase()]
		}).join(" ")
	}, [text])

	return (
		<div className="flex flex-col gap-4">
			<input className="border rounded-lg px-2 py-1" type="text" value={text} onInput={(e) => setText(e.currentTarget.value)} />

			<Result result={result} />
		</div>
	)
}

function RailwayCipher() {
	const [text, setText] = useState<string>("")
	const [rowAmount, setrowAmount] = useState<number>(0)
	const [offset, setOffset] = useState<number>(0)
	const [error, setError] = useState<string | null>(null)
	const result = useMemo<string>(() => {
		setError(null)
		if (offset > 0) {
			console.warn("this feature is not implemented yet")
		}

		if (rowAmount < 2) {
			setError("the row amount must be more than one!")
			return ""
		}

		let result : string[][] = Array.from({ length : rowAmount }).map(() => Array(text.length).fill(""))

		let j : number = (0 + offset) % rowAmount
		let step : number = 1
		for (let i : number = 0; i < text.length; i++) {
			result[j][i] = text[i]

			if (j === 0) {
				step = 1
			} else if (j == rowAmount - 1) {
				step = -1
			}

			j += step
		}

		return result.flat().filter((item) => item !== "").join("")
	}, [text, rowAmount, offset])

	return (
		<div className="flex flex-col gap-4">
			<div className="border flex flex-col rounded-lg p-3 gap-2">
				<input className="border rounded-lg px-2 py-1" type="text" value={text} onInput={(e) => setText(e.currentTarget.value)} />
				<input className="border rounded-lg px-2 py-1" type="number" value={rowAmount} onInput={(e) => setrowAmount(Number(e.currentTarget.value))} min={0} />
				<input className="border rounded-lg px-2 py-1" type="number" value={offset} onInput={(e) => setOffset(Number(e.currentTarget.value))} />
			</div>

			<Result result={result} />

			{error && <Error errorText={error} />}
		</div>
	)
}