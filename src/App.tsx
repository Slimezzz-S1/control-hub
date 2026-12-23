import { HashRouter, Route, Routes } from "react-router"
import AppLayout from "./components/main/AppLayout"
import HomePage from "./pages/Home"
import CreditsPage from "./pages/Credits"
import pages from "./constants/pages"

export default function App() {
    return (
        <HashRouter useTransitions={true}>
			<Routes>
				<Route element={<AppLayout />}>
					{pages.map((page) => {
						switch (page.type) {
							case "base":
								return <Route key={page.route} path={page.route} element={page.Component} />
							case "main":
								return <Route index key="/" path="/" element={page.Component} />
							case "not-found":
								return <Route key="404" path="*" element={page.Component} />
						}
					})}
				</Route>
			</Routes>
		</HashRouter>
    )
}