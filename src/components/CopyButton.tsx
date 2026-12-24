import { ComponentProps, useState } from "react"
import { twMerge } from "tailwind-merge"

interface CopyButtonProps extends ComponentProps<"button"> {
	textToCopy : string
}

export default function CopyButton({ textToCopy, onClick, className, ...rest } : CopyButtonProps) {
	const [isCopied, setIsCopied] = useState<boolean>(false)

	const handleCopy = async (e : React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
		onClick?.(e)

		try {
			await navigator.clipboard.writeText(textToCopy)
			setIsCopied(true)
			setTimeout(() => setIsCopied(false), 2000)
		} catch (err) {
			console.error('Failed to copy text:', err)
		}
	}

	return (
		<button onClick={handleCopy} className={twMerge("", className)} {...rest}>
			{isCopied ? "Copied!" : "Copy"}
		</button>
	)
}