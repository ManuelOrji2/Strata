// "use client";

// import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
// import DashboardNavigation from "@/app/_components/DashboardNavigation/DashboardNavigation";
// import { DashboardSidebar } from "@/app/_components/DashboardSidebar/DashboardSidebar";
// import { useState } from "react";

// export default function Layout({ children }: { children: React.ReactNode }) {
// 	const [tab, setTab] = useState(0);
// 	return (
// 		<SidebarProvider className="flex h-screen  bg-[#F5F2E9] ">
// 			<aside>
// 				<DashboardSidebar setTab={setTab} />
// 			</aside>
// 			<div className="flex flex-col flex-1">
// 				<header className="flex border-b border-[#D0D0D0] p-3 bg-[#FFFCF2]">
// 					<SidebarTrigger />
// 					<DashboardNavigation />
// 				</header>
// 				<main tab={tab} className="overflow-y-scroll">

// 				</main>
// 			</div>
// 		</SidebarProvider>
// 	);
// }

"use client";

import { useState } from "react";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import DashboardNavigation from "@/app/_components/DashboardNavigation/DashboardNavigation";
import { DashboardSidebar } from "@/app/_components/DashboardSidebar/DashboardSidebar";

import Overview from "@/app/_components/Overview/Overview";
import Objectives from "@/app/_components/Objectives/Objectives";
import Initiatives from "@/app/_components/Initiatives/Initiatives";
import Roadmap from "@/app/_components/Roadmap/Roadmap";
import Reports from "@/app/_components/Reports/Reports";
import Teams from "@/app/_components/Teams/Teams";
import Documents from "@/app/_components/Documents/Documents";

Initiatives;

const TAB_COMPONENTS = [
	Overview,
	Objectives,
	Initiatives,
	Roadmap,
	Reports,
	Teams,
	Documents,
];
export default function Layout() {
	const [tab, setTab] = useState(0);
	const ActiveTab = TAB_COMPONENTS[tab];

	return (
		<SidebarProvider className="flex h-screen bg-[#F5F2E9]">
			<aside>
				<DashboardSidebar setTab={setTab} />
			</aside>
			<div className="flex flex-col flex-1">
				<header className="flex border-b border-[#D0D0D0] p-3 bg-[#FFFCF2]">
					<SidebarTrigger />
					<DashboardNavigation />
				</header>
				<main className="overflow-y-scroll">
					<ActiveTab />
				</main>
			</div>
		</SidebarProvider>
	);
}
