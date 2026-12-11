"use client";

import "@/app/globals.css";

import Image, { StaticImageData } from "next/image";
// The Problem Section Images imports
import launchMobileImg from "@/public/launch mobile app.svg";
import strategyImg from "@/public/strategy.svg";
import partnerOutreachImg from "@/public/partner outreach.svg";

// The Problem Section
interface theProblemSecCardDetail {
	num: string;
	img: StaticImageData;
	h1: string;
	p: string;
}

const theProblemSecCardDetails: theProblemSecCardDetail[] = [
	{
		num: "[01]",
		img: launchMobileImg,
		h1: "Priorities shift without visibility",
		p: "As teams grow, goals evolve — but updates don’t reach everyone. Work continues, but alignment fades.",
	},
	{
		num: "[02]",
		img: strategyImg,
		h1: " Strategy stays in documents",
		p: "Plans sit in slides and Notion pages. Execution happens elsewhere  disconnected from strategy.",
	},
	{
		num: "[03]",
		img: partnerOutreachImg,
		h1: "No clear ownership of outcomes",
		p: "Objectives are shared, but accountability isn’t. Teams move, but results stall.",
	},
];

const LandingProblemSection = () => {
	return (
		<section className="landing-section landing-problem container mx-auto border-x border-[#D0D0D0]">
			<div className="landing-section-heading flex flex-col items-center gap-2.5">
				<span className="text-[#141414] bg-[#F7CF49] font-medium font-[Geist Mono] text-[0.8rem] px-3 p-1.5">
					THE PROBLEM
				</span>
				<h1 className="landing-section-title text-[40px] font-semibold font-[manrope]">
					Growth creates misalignment
				</h1>
				<p className="landing-section-description text-center text-[0.875rem] text-[#808080] font-medium font-[manrope]">
					As teams scale, priorities shift, ownership blurs, and execution
					drifts
					<br className="landing-desktop-break" /> from strategy.
				</p>
			</div>
			<div className="landing-problem-grid">
				{theProblemSecCardDetails.map((detail) => (
					<article className="landing-problem-card" key={detail.num}>
						<div className="landing-problem-card-visual">
							<span className="text-[0.75rem] text-[#8F8F8F] font-[Geist Mono] font-medium">
								{detail.num}
							</span>
							<Image src={detail.img} alt="" />
						</div>
						<div className="landing-problem-card-copy">
							<h2 className="text-[1rem] font-[manrope] font-semibold">
								{detail.h1}
							</h2>
							<p className="text-[#808080] font-[manrope] text-[0.875rem]">
								{detail.p}
							</p>
						</div>
					</article>
				))}
			</div>
		</section>
	);
};

export default LandingProblemSection;
