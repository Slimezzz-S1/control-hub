import CopyButton from "@/components/CopyButton"
import { ReactNode, useEffect, useState } from "react"
import Select from "react-select"

interface Cipher {
	name : string
	label : string
	Component : ReactNode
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

function CaesarCipher() {
	const [text, setText] = useState<string>("")
	const [shift, setShift] = useState<number>(0)
	const [result, setResult] = useState<string>("")

	useEffect(() => {

		setResult([...text].map((char) => {
			if (!/^[A-Za-z]+$/.test(char)) return char
			
			const char_offset = char === char.toLowerCase() ? 97 : 65
			return String.fromCharCode(((char.charCodeAt(0) - char_offset + shift) % 26) + char_offset)
		}).join(""))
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

			<div className="border p-3 rounded-lg">
				<p className="text-2xl font-bold">
					result :
				</p>

				<p>
					{result}
				</p>

				<CopyButton textToCopy={result} />
			</div>
		</div>
	)
}

function VigenereCipher() {
	return (
		<div>
			wip
		</div>
	)
}