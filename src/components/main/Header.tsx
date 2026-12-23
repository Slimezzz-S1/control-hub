import BaseComponent from "@/lib/BaseComponent"
import { twMerge } from "tailwind-merge"

interface HeaderProps extends BaseComponent {}

export default function Header({ className, style, ...rest } : HeaderProps) {
	return (
		<header style={style} className={twMerge("h-16 flex items-center justify-between p-2", className)} {...rest}>
			<p className="text-2xl font-bold">
				Control Hub
			</p>
			<p>
				Work in progress
			</p>
		</header>
	)
}