import { Suspense } from "react";
import Header from "./Header";
import { Outlet } from "react-router";

export default function AppLayout() {
	return (
		<>
		<Header />
		
		<div>
			<Suspense fallback={null}>
				<Outlet />
			</Suspense>
		</div>
		</>
	)
}