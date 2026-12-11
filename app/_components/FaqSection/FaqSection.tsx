"use client";

import "@/app/globals.css";
import Image, { StaticImageData } from "next/image";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";

// FAQ
import faqSecbgImg from "@/public/faq bg.svg";
import faqSecImg1 from "@/public/faq img1.svg";
import faqSecImg2 from "@/public/faq img2.svg";

// FAQ section
interface faqAccordionDetail {
	h1: string;
	p: string;
}

const faqAccordionDetails: faqAccordionDetail[] = [
	{
		h1: "Who is Strata for?",
		p: "Strata is designed for teams of all sizes that need a better way to define objectives, align initiatives, assign ownership, and track progress in one place.",
	},
	{
		h1: "Can I invite my team?",
		p: "Strata is designed for teams of all sizes that need a better way to define objectives, align initiatives, assign ownership, and track progress in one place.",
	},
	{
		h1: "Is there a free plan?",
		p: "Strata is designed for teams of all sizes that need a better way to define objectives, align initiatives, assign ownership, and track progress in one place.",
	},
	{
		h1: "Can I track OKRs?",
		p: "Strata is designed for teams of all sizes that need a better way to define objectives, align initiatives, assign ownership, and track progress in one place.",
	},
	{
		h1: "Does Strata integrate with other tools?",
		p: "Strata is designed for teams of all sizes that need a better way to define objectives, align initiatives, assign ownership, and track progress in one place.",
	},
	{
		h1: "Is my data secure?",
		p: "Strata is designed for teams of all sizes that need a better way to define objectives, align initiatives, assign ownership, and track progress in one place.",
	},
	{
		h1: "Do you offer custom enterprise pricing?",
		p: "Strata is designed for teams of all sizes that need a better way to define objectives, align initiatives, assign ownership, and track progress in one place.",
	},
];

const FaqSection = () => {
	return (
		<section className="landing-section landing-faq">
			<div className="landing-faq-layout container mx-auto border-x border-[#D0D0D0]">
				<div className="landing-faq-art relative flex flex-col items-center justify-center gap-4">
					<Image className="object-cover -z-5" fill src={faqSecbgImg} alt="" />
					<Image className="" src={faqSecImg1} alt="" />
					<Image className="" src={faqSecImg2} alt="" />
				</div>
				<div className="landing-faq-content flex flex-col gap-9">
					<div className="landing-section-heading flex flex-col gap-2.5">
						<div>
							<span className="text-[#141414] bg-[#F7CF49] font-medium font-[Geist Mono] text-[0.75rem] px-3 p-1.5">
								FAQ
							</span>
						</div>
						<h2 className="landing-section-title text-[40px] font-semibold font-[manrope]">
							Everything you need to
							<br className="landing-desktop-break" /> know
						</h2>
						<p className="landing-section-description text-[0.875rem] text-[#808080] font-medium font-[manrope]">
							Answers to common questions about Strata. Need more help? Reach
							out to us at
							<br className="landing-desktop-break" /> help@strata.com.
						</p>
					</div>
					<div className="landing-faq-accordion">
						{faqAccordionDetails.map((faqAccordionDetail, i) => (
							<Accordion key={i} defaultValue={[i]}>
								<AccordionItem value={0}>
									<AccordionTrigger className="text-[1rem] text-[#141414] font-[manrope]! font-semibold cursor-pointer">
										{faqAccordionDetail.h1}
									</AccordionTrigger>
									<AccordionContent className="text-[#808080] text-[0.875rem] font-[manrope]! px-9 pb-4">
										{faqAccordionDetail.p}
									</AccordionContent>
								</AccordionItem>
							</Accordion>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default FaqSection;
