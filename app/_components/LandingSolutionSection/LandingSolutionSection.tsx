"use client";

import "@/app/globals.css";
import Image, { StaticImageData } from "next/image";

// Solution Section Image imports
import solutionSecImg from "@/public/solution sec image.png";

const LandingSolutionSection = () => {
	return (
		<section className="landing-section landing-solution container mx-auto border-x border-[#D0D0D0]">
			<div className="landing-section-heading flex flex-col items-center gap-2.5">
				<span className="text-[#141414] bg-[#F7CF49] font-medium font-[Geist Mono] text-[0.8rem] px-3 p-1.5">
					THE SOLUTION
				</span>
				<h1 className="landing-section-title text-[40px] font-semibold font-[manrope]">
					A system for aligned execution
				</h1>
				<p className="landing-section-description text-center text-[0.875rem] text-[#808080] font-medium font-[manrope]">
					Strata gives teams a clear structure to define priorities, align
					<br className="landing-desktop-break" /> initiatives, and track
					progress in one place.
				</p>
			</div>
			<div className="landing-solution-visual relative w-full">
				<Image
					className="object-cover"
					fill
					loading="eager"
					src={solutionSecImg}
					alt=""
				/>
			</div>
		</section>
	);
};

export default LandingSolutionSection;
