import RoadmapTableImg from "@/public/RoadmapTableImg.svg";

import Image from "next/image";
import { Plus, ChevronDown, Minus } from "lucide-react";
import TimelineIcon from "@/public/timeline_view_icon.svg";

const Roadmap = () => {
	return (
		<main className="w-312.25 container m-auto flex flex-col gap-6 py-6">
			<div>
				<h1 className="text-[#141414] font-[Manrope] text-[2.25rem] font-semibold">
					Roadmap
				</h1>
				<div className="flex items-center justify-between">
					<p className="text-[#808080] font-[Manrope] text-[0.875rem] font-medium">
						Visualize your strategic plan and track progress across quarters.
					</p>
					<div className="flex gap-5 items-center">
						<div className="flex items-center gap-2 border border-[#D0D0D0] text-[0.75rem] h-10.25 w-26.5 p-4">
							<Plus className="w-4 h-4 cursor-pointer" />
							<span>100</span>
							<Minus className="w-4 h-4 cursor-pointer" />
						</div>
						<div className="flex items-center gap-2 border border-[#D0D0D0] text-[0.75rem] h-10.25 p-4">
							<div>
								<Image className="w-4 h-4" src={TimelineIcon} alt="" />
							</div>
							<span>TIMELINE VIEW</span>
							<ChevronDown className="w-4 h-4 cursor-pointer" />
						</div>
						<div className="flex items-center gap-2 bg-[#A9E1FF] text-[0.75rem] h-10.25  p-4">
							<div>
								<Plus className="h-4 w-4" />
							</div>
							<span>NEW INITIATIVE</span>
						</div>
					</div>
				</div>
			</div>
			<div className="mb-4">
				<div className="relative w-full">
					<Image loading="eager" src={RoadmapTableImg} alt="" />
				</div>
			</div>
		</main>
	);
};

export default Roadmap;
