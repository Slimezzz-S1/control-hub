import { HashRouter, Route, Routes } from "react-router"
import AppLayout from "./components/main/AppLayout"
import HomePage from "./pages/Home"

export default function App() {
    return (
        <HashRouter useTransitions={true}>
			<Routes>
				<Route element={<AppLayout />}>
					<Route index key="/" element={<HomePage />} />
				</Route>
			</Routes>
		</HashRouter>
    )
}