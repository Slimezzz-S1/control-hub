import pages from "@/constants/pages";
import { useLocation, useNavigate } from "react-router";

export default function Sidebar() {
	const navigate = useNavigate()
	const location = useLocation()

	return (
		<aside className="p-3 border-r-2">
			<nav className="flex flex-col gap-4">
				{pages.map((page) => {
					if (page.type === "not-found") return
					const route = page.type === "main" ? "/" : page.route

					return (
						<button key={page.name} className={"flex flex-col items-center border-3 rounded-lg p-1 " + (location.pathname === route ? "bg-foreground text-background border-foreground" : "bg-transparent text-foreground")} onClick={() => navigate(route)} title={page.description ?? ""}>
							{page.Icon && (
								<page.Icon className="w-7 aspect-square" />
							)}
							{page.label ?? page.name}
						</button>
					)
				})}
			</nav>
		</aside>
	)
}