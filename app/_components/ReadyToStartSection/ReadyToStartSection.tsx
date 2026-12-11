"use client";

import Image, { StaticImageData } from "next/image";
import whiteRightArrow from "@/public/white right arrow.svg";

const ReadyToStartSection = () => {
	return (
		<section className="landing-cta bg-[#4B4B4B]">
			<div className="landing-cta-content container m-auto border-x border-[#ADADAD] flex flex-col items-center gap-2.5 py-20">
				<span className="text-[#141414] bg-[#F7CF49] font-medium font-[Geist Mono] text-[0.75rem] px-3 p-1.5">
					READY TO START?
				</span>

				<div
					className="cta-text-row flex justify-evenly border-y border-[#ADADAD] font-[manrope] font-semibold tracking-[0%] text-[#FFFCF2] w-full my-8"
					role="group"
					aria-label="Turn strategy into execution, alignment, purpose, and clarity"
				>
					<div className="cta-left-copy border-r border-[#ADADAD] w-full">
						Turn strategy into
					</div>
					<div className="cta-right-copy w-full overflow-hidden relative">
						<div
							className="cta-words flex flex-col absolute w-full"
							aria-hidden="true"
						>
							<div className="cta-word border-b border-[#ADADAD] text-[#FFFCF2]">
								Execution
							</div>
							<div className="cta-word border-b border-[#ADADAD] text-[#FFFCF2]">
								Alignment
							</div>
							<div className="cta-word border-b border-[#ADADAD] text-[#FFFCF2]">
								Purpose
							</div>
							<div className="cta-word border-b border-[#ADADAD] text-[#FFFCF2]">
								Clarity
							</div>
							<div className="cta-word border-b border-[#ADADAD] text-[#FFFCF2]">
								Execution
							</div>
						</div>
					</div>
				</div>
				<div className="flex items-center">
					<button className="bg-[#A9E1FF] text-[12px] px-5 py-3 text-[#141414] font-[Geist Mono] cursor-pointer">
						START FREE TRIAL
					</button>
					<button className="text-[12px] px-5 py-3 text-[#FFFCF2] font-[Geist Mono] cursor-pointer flex items-center gap-1">
						<span>BOOK DEMO</span>
						<Image src={whiteRightArrow} alt="" />
					</button>
				</div>
			</div>
		</section>
	);
};

export default ReadyToStartSection;
