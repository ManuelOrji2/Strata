// overview highlights
import totalDocumentsIcon from "@/public/Total documents icon.svg";
import sharedWithMeIcon from "@/public/shared with me Icon.svg";
import favoriteIcon from "@/public/favorites icon.svg";
import storageUsedIcon from "@/public/storage used icon.svg";

import DocumentsListImg from "@/public/Documents list.svg";

import storageOverview from "@/public/storage overview.svg";
import quickFilters from "@/public/quick filters.svg";
import recentDocuments from "@/public/recent documents.svg";
import documentActions from "@/public/document actions.svg";

import Image, { StaticImageData } from "next/image";
import { Plus } from "lucide-react";
import filterIcon from "@/public/filter_icon.svg";

// Teams Cards highlights

interface strataTeamsHighlightsCardDetail {
	img: StaticImageData;
	h1: string;
	digits: number | string;
	changes: string | null;
	changes_comment: string | StaticImageData;
}

const strataTeamsHighlightsCardDetails: strataTeamsHighlightsCardDetail[] = [
	{
		img: totalDocumentsIcon,
		h1: "TOTAL DOCUMENTS",
		digits: 128,
		changes: "+12",
		changes_comment: "THIS MONTH",
	},
	{
		img: sharedWithMeIcon,
		h1: "SHARED WITH ME",
		digits: 24,
		changes: "+5",
		changes_comment: "THIS MONTH",
	},
	{
		img: favoriteIcon,
		h1: "FAVORITES",
		digits: 18,
		changes: "+1",
		changes_comment: "THIS MONTH",
	},
	{
		img: storageUsedIcon,
		h1: "STORAGE USED",
		digits: "3 GB",
		changes: "OF 10GB",
		changes_comment: "MANGE TEAMS",
	},
];

// overview analysis cards
interface strataTeamsAnalysisCardDetail {
	img: StaticImageData;
}

const strataTeamsAnalysisCardDetails: strataTeamsAnalysisCardDetail[] = [
	{
		img: storageOverview,
	},
	{
		img: quickFilters,
	},
	{
		img: recentDocuments,
	},
	{
		img: documentActions,
	},
];

interface strataDocumentsListTabHeader {
	name: string;
}

const strataDocumentsListTabHeaders: strataDocumentsListTabHeader[] = [
	{
		name: "All documents",
	},
	{
		name: "Strategy",
	},
	{
		name: "Reports",
	},
	{
		name: "Research",
	},
	{
		name: "Presentations",
	},
	{
		name: "Templates",
	},
	{
		name: "Other",
	},
];

const Reports = () => {
	return (
		<main className="w-312.25 container m-auto flex flex-col gap-6 py-6">
			<div>
				<h1 className="text-[#141414] font-[Manrope] text-[2.25rem] font-semibold">
					Documents
				</h1>
				<div className="flex items-center justify-between">
					<p className="text-[#808080] font-[Manrope] text-[0.875rem] font-medium">
						Centralize and organize important files and resources.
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
							<span>UPLOAD DOCUMENT</span>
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
					<div className="flex flex-col gap-4">
						<div className="flex items-center justify-between text-[0.875rem] text-[#808080] border-b border-[#D0D0D0] font-semibold  font-[Manrope] h-9 py-8 px-2">
							{strataDocumentsListTabHeaders.map((docListItem, i) => (
								<div className="cursor-pointer" key={i}>
									{docListItem.name}
								</div>
							))}
						</div>
						<div className="">
							<Image src={DocumentsListImg} alt="" />
						</div>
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
