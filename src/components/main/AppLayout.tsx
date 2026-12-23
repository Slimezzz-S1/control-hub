import { Suspense } from "react";
import Header from "./Header";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";

export default function AppLayout() {
	return (
		<div className="grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] *:border w-full h-screen">
			<Header className="col-span-2" />

			<Sidebar />
			
			<div className="">
				<Suspense fallback={null}>
					<Outlet />
				</Suspense>
			</div>
		</div>
	)
}