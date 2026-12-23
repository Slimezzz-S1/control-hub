import pages from "@/constants/pages";
import { useNavigate } from "react-router";

export default function Sidebar() {
	const navigate = useNavigate()

	return (
		<aside className="p-2">
			<nav className="flex flex-col gap-4">
				{pages.map((page) => {
					if (page.type === "not-found") return

					return (
						<button className="flex flex-col items-center" onClick={() => navigate(page.type === "main" ? "/" : page.route)}>
							{page.Icon && (
								<page.Icon className="w-8 aspect-square" />
							)}
							{page.label ?? page.name}
						</button>
					)
				})}
			</nav>
		</aside>
	)
}