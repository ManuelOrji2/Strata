// overview highlights
import activeObjImg from "@/public/active_objectives.svg";
import onTrackImg from "@/public/On_Track.svg";
import atRiskImg from "@/public/At_Risk.svg";
import completedImg from "@/public/Completed.svg";

import initiativeTableImg from "@/public/initiativeTableImg.svg";

import Image, { StaticImageData } from "next/image";
import { SearchIcon, Plus, Menu, ChevronDown } from "lucide-react";
import filterIcon from "@/public/filter_icon.svg";

// objective Cards highlights

interface strataObjectivesHighlightsCardDetail {
	img: StaticImageData;
	h1: string;
	digits: number | string;
	changes: string | null;
	changes_comment: string;
}

const strataObjectivesHighlightsCardDetails: strataObjectivesHighlightsCardDetail[] =
	[
		{
			img: activeObjImg,
			h1: "TOTAL INITIATIVES",
			digits: 18,
			changes: "+3",
			changes_comment: "VS LAST QUARTER",
		},
		{
			img: onTrackImg,
			h1: "ON TRACK",
			digits: 9,
			changes: null,
			changes_comment: "50%  OF ACTIVE",
		},
		{
			img: atRiskImg,
			h1: "AT RISK",
			digits: 6,
			changes: null,
			changes_comment: "25% OF ACTIVE",
		},
		{
			img: completedImg,
			h1: "COMPLETED",
			digits: 3,
			changes: "50%",
			changes_comment: "OF TOTAL",
		},
	];

const Initiatives = () => {
	return (
		<main className="w-312.25 container m-auto flex flex-col gap-6 py-6">
			<div>
				<h1 className="text-[#141414] font-[Manrope] text-[2.25rem] font-semibold">
					Initiatives
				</h1>
				<p className="text-[#808080] font-[Manrope] text-[0.875rem] font-medium">
					Break down objectives into actionable initiatives and track execution
				</p>
			</div>
			<div className="flex justify-between">
				{strataObjectivesHighlightsCardDetails.map((stratadata, i) => (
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
			<div className="flex justify-between">
				<div className="flex gap-5 items-center">
					<div className="flex items-center border border-[#D0D0D0] w-69.75 px-2 py-1">
						<div className="p-2">
							<SearchIcon className="w-3.75 h-3.75" />
						</div>
						<input
							className="outline-none border-none text-[0.825rem]"
							type="text"
							placeholder="Search initiatives..."
						/>
					</div>
					<div className="flex items-center gap-2 border border-[#D0D0D0] text-[0.75rem] h-10.25 w-26.5 p-4">
						<div>
							<Image src={filterIcon} alt="" />
						</div>
						<span>FILTER</span>
					</div>
					<div className="flex items-center gap-2 border border-[#D0D0D0] text-[0.75rem] h-10.25 w-25 p-4">
						<span>STATUS</span>
						<ChevronDown className="w-4 h-4 cursor-pointer" />
					</div>
					<div className="flex items-center gap-2 border border-[#D0D0D0] text-[0.75rem] h-10.25 w-25 p-4">
						<span>OWNER</span>
						<ChevronDown className="w-4 h-4 cursor-pointer" />
					</div>
				</div>
				<div className="flex gap-5 items-center">
					<div className="flex items-center gap-2 bg-[#A9E1FF] text-[0.75rem] h-10.25  p-4">
						<div>
							<Plus className="h-4 w-4" />
						</div>
						<span>NEW INITIATIVE</span>
					</div>
				</div>
			</div>
			<div className="mb-4">
				<div className="relative w-full ">
					<Image loading="eager" src={initiativeTableImg} alt="" />
				</div>
			</div>
		</main>
	);
};

export default Initiatives;
