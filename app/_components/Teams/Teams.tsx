// overview highlights
import teamsIcon from "@/public/TeamsIcon.svg";
import activeTeamsIcon from "@/public/ActiveTeamsIcon.svg";
import teamsAdmin from "@/public/Team Admins Icon.svg";

import TeamsListImg from "@/public/Teams_List.svg";

import teamOverview from "@/public/Team overview.svg";
import recentActivity from "@/public/Recent activity.svg";
import pendingInvite from "@/public/Pending invite.png";

import Image, { StaticImageData } from "next/image";
import { Plus } from "lucide-react";
import filterIcon from "@/public/filter_icon.svg";

// Teams Cards highlights

interface strataTeamsHighlightsCardDetail {
	img: StaticImageData;
	h1: string;
	digits: number | string;
	changes: string | null;
	changes_comment: string;
}

const strataTeamsHighlightsCardDetails: strataTeamsHighlightsCardDetail[] = [
	{
		img: teamsIcon,
		h1: "TEAM MEMBERS",
		digits: 18,
		changes: "+4",
		changes_comment: "THIS MONTH",
	},
	{
		img: activeTeamsIcon,
		h1: "ACTIVE TEAMS",
		digits: 9,
		changes: "+1",
		changes_comment: "THIS MONTH",
	},
	{
		img: teamsAdmin,
		h1: "TEAM ADMINS",
		digits: 6,
		changes: null,
		changes_comment: "MANGE TEAMS",
	},
];

// overview analysis cards
interface strataTeamsAnalysisCardDetail {
	img: StaticImageData;
}

const strataTeamsAnalysisCardDetails: strataTeamsAnalysisCardDetail[] = [
	{
		img: teamOverview,
	},
	{
		img: recentActivity,
	},
	{
		img: pendingInvite,
	},
];

const Reports = () => {
	return (
		<main className="w-312.25 container m-auto flex flex-col gap-6 py-6">
			<div>
				<h1 className="text-[#141414] font-[Manrope] text-[2.25rem] font-semibold">
					Teams
				</h1>
				<div className="flex items-center justify-between">
					<p className="text-[#808080] font-[Manrope] text-[0.875rem] font-medium">
						Manage your teams and their access to objectives, initiatives and
						reports.
					</p>
					<div className="flex gap-5 items-center">
						<div className="flex items-center gap-2 border border-[#D0D0D0] text-[0.75rem] h-10.25 p-4">
							<div>
								<Image src={filterIcon} alt="" />
							</div>
							<span>FILTERS</span>
						</div>
						<div className="flex items-center gap-2 bg-[#A9E1FF] text-[0.75rem] h-10.25  p-4">
							<div>
								<Plus className="h-4 w-4" />
							</div>
							<span>INVITE MEMBER</span>
						</div>
					</div>
				</div>
			</div>
			<div className="flex justify-between gap-4">
				<div className="flex flex-col gap-4 w-226.5">
					<div className="flex justify-between gap-4">
						{strataTeamsHighlightsCardDetails.map((stratadata, i) => (
							<div
								className="bg-[#FFFCF2] flex flex-col gap-5 p-4 w-74.5 h-36.75"
								key={i}
							>
								<div className="flex gap-5">
									<Image src={stratadata.img} alt="" />
									<div>
										<h1 className="font-[Geist Mono] text-[#141414] text-[0.75rem] font-medium">
											{stratadata.h1}
										</h1>
										<span className="text-[2rem] font-[Geist Mono] font-medium text-[#141414]">
											{stratadata.digits}
										</span>
									</div>
								</div>
								<div className="flex gap-2 text-[#808080] text-[0.75rem]">
									<span className="text-[#506EFF]">{stratadata.changes}</span>
									<span>{stratadata.changes_comment}</span>
								</div>
							</div>
						))}
					</div>
					<div className="relative w-226.5 h-155">
						<Image fill src={TeamsListImg} alt="" />
					</div>
				</div>
				<div className="flex flex-col gap-4 justify-between">
					{strataTeamsAnalysisCardDetails.map((stratadata, i) => (
						<div className="" key={i}>
							<Image src={stratadata.img} alt="" />
						</div>
					))}
				</div>
			</div>
		</main>
	);
};

export default Reports;
