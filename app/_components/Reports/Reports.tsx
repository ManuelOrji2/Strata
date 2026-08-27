// overview highlights
import activeObjImg from "@/public/active_objectives.svg";
import onTrackImg from "@/public/On_Track.svg";
import atRiskImg from "@/public/At_Risk.svg";
import completedImg from "@/public/Completed.svg";

// report analysis
import strategicProgressOvertimeImg from "@/public/strategic_progress_overtime.svg";
import objectiveHealthImg from "@/public/objective_health.svg";
import initiativeDistributionImg from "@/public/initiative distribution.svg";

import TopPerformingImg from "@/public/Top_performing_objectives.svg";
import AtRiskObjectivesImg from "@/public/At_Risk_Objectives.svg";
import ExecutiveSummaryImg from "@/public/Executive_summary.svg";

import objectivesListImg from "@/public/objectivesList.svg";

import Image, { StaticImageData } from "next/image";
import { ChevronDown, DownloadIcon } from "lucide-react";
import filterIcon from "@/public/filter_icon.svg";

// objective Cards highlights

interface strataReportsHighlightsCardDetail {
	img: StaticImageData;
	h1: string;
	digits: number | string;
	changes: string | null;
	changes_comment: string;
}

const strataReportsHighlightsCardDetails: strataReportsHighlightsCardDetail[] =
	[
		{
			img: activeObjImg,
			h1: "OBJECTIVE COMPLETION RATE",
			digits: "78%",
			changes: "+12%",
			changes_comment: "VS LAST QUARTER",
		},
		{
			img: onTrackImg,
			h1: "INITIATIVE SUCCESS RATE",
			digits: "68%",
			changes: "+8%",
			changes_comment: " VS LAST QUARTER",
		},
		{
			img: atRiskImg,
			h1: "TEAMS ON TRACK",
			digits: "85%",
			changes: "+5%",
			changes_comment: "VS LAST QUARTER",
		},
		{
			img: completedImg,
			h1: "AVERAGE PROGRESS",
			digits: "64%",
			changes: "+3%",
			changes_comment: "VS LAST QUARTER",
		},
	];

// overview analysis cards
interface strataReportsAnalysisCardDetail {
	img: StaticImageData;
	width: number;
	height: number;
}

const strataReportsAnalysisCardDetailsGrpOne: strataReportsAnalysisCardDetail[] =
	[
		{
			img: strategicProgressOvertimeImg,
			width: 573,
			height: 332,
		},
		{
			img: objectiveHealthImg,
			width: 319,
			height: 332,
		},
		{
			img: initiativeDistributionImg,
			width: 319,
			height: 332,
		},
	];

const strataReportsAnalysisCardDetailsGrpTwo: strataReportsAnalysisCardDetail[] =
	[
		{
			img: TopPerformingImg,
			width: 456,
			height: 369,
		},
		{
			img: AtRiskObjectivesImg,
			width: 456,
			height: 369,
		},
		{
			img: ExecutiveSummaryImg,
			width: 297,
			height: 369,
		},
	];

const Reports = () => {
	return (
		<main className="w-312.5 container m-auto flex flex-col gap-6 py-6">
			<div>
				<h1 className="text-[#141414] font-[Manrope] text-[2.25rem] font-semibold">
					Reports
				</h1>
				<div className="flex items-center justify-between">
					<p className="text-[#808080] font-[Manrope] text-[0.875rem] font-medium">
						Measure progress, identify risks, and understand how initiatives
						drive strategic outcomes.
					</p>
					<div className="flex gap-5 items-center">
						<div className="flex items-center gap-2 border border-[#D0D0D0] text-[0.75rem] h-10.25 p-4">
							<div>
								<Image src={filterIcon} alt="" />
							</div>
							<span>ALL TEAMS</span>
							<ChevronDown className="w-4 h-4 cursor-pointer" />
						</div>
						<div className="flex items-center gap-2 bg-[#A9E1FF] text-[0.75rem] h-10.25  p-4">
							<div>
								<DownloadIcon className="h-4 w-4" />
							</div>
							<span>EXPORT</span>
						</div>
					</div>
				</div>
			</div>
			<div className="flex justify-between">
				{strataReportsHighlightsCardDetails.map((stratadata, i) => (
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
				{strataReportsAnalysisCardDetailsGrpOne.map((strataData, i) => (
					<div key={i} className="bg-red-200">
						<Image src={strataData.img} alt="" />
					</div>
				))}
			</div>
			<div className="flex justify-between">
				{strataReportsAnalysisCardDetailsGrpTwo.map((strataData, i) => (
					<div key={i} className="bg-red-400">
						<Image src={strataData.img} alt="" />
					</div>
				))}
			</div>
		</main>
	);
};

export default Reports;
