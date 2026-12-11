"use client";

import "@/app/globals.css";
import Image, { StaticImageData } from "next/image";

// Impact Section
import quoteImgTag from "@/public/quote.png";
import sarahJohnsonImg from "@/public/Sarah Johnson.svg";
import martinsIzuImg from "@/public/Martins Izu.svg";
import emmaWilsonImg from "@/public/Emma Wilson.svg";

import impactlogo1 from "@/public/logo1.svg";
import impactlogo2 from "@/public/logo2.svg";
import impactlogo3 from "@/public/logo3.svg";
import impactlogo4 from "@/public/logo4.svg";
import impactlogo5 from "@/public/logo5.svg";
import impactlogo6 from "@/public/logo6.svg";
import impactlogo7 from "@/public/logo7.svg";
import impactlogo8 from "@/public/logo8.svg";
import impactlogo9 from "@/public/logo9.svg";
import impactlogo10 from "@/public/logo10.svg";
import impactlogo11 from "@/public/logo11.svg";

// Impact section
interface testimony {
	quoteImgTag: StaticImageData;
	quotes: string;
	img: StaticImageData;
	name: string;
	position: string;
}

const testimonies: testimony[] = [
	{
		quoteImgTag: quoteImgTag,
		quotes: "“We stopped managing strategy in documents.”",
		img: sarahJohnsonImg,
		name: "Sarah Johnson",
		position: "Head of product, ACME",
	},
	{
		quoteImgTag: quoteImgTag,
		quotes: "“Our roadmap finally reflects reality.”",
		img: martinsIzuImg,
		name: "Martins Izu",
		position: "CEO, NCS Crop",
	},
	{
		quoteImgTag: quoteImgTag,
		quotes: "“Meetings became 50% shorter.”",
		img: emmaWilsonImg,
		name: "Emma Wilson",
		position: "Founder, Tuple",
	},
];

// Impact Section Logos
const impactSecLogos: StaticImageData[] = [
	impactlogo1,
	impactlogo2,
	impactlogo3,
	impactlogo4,
	impactlogo5,
	impactlogo6,
	impactlogo7,
	impactlogo8,
	impactlogo9,
	impactlogo10,
	impactlogo11,
];

const LandingImpactSection = () => {
	return (
		<section className="landing-section landing-impact container m-auto border-x border-[#D0D0D0]">
			<div className="landing-section-heading flex flex-col items-center gap-2.5">
				<span className="text-[#141414] bg-[#F7CF49] font-medium font-[Geist Mono] text-[0.75rem] px-3 p-1.5">
					THE IMPACT
				</span>
				<h1 className="landing-section-title text-[40px] font-semibold font-[manrope]">
					Clarity changes how teams execute
				</h1>
				<p className="landing-section-description text-center text-[0.875rem] text-[#808080] font-medium font-[manrope]">
					When strategy, ownership, and progress live in one place, teams spend
					less time
					<br className="landing-desktop-break" /> coordinating and more time
					delivering results.
				</p>
			</div>
			<div className="landing-testimonials border-y border-[#D0D0D0]">
				{testimonies.map((testimony, i) => (
					<div
						className="landing-testimonial flex flex-col justify-between"
						key={i}
					>
						<div className="landing-testimonial-quote flex flex-col gap-4">
							<Image src={testimony.quoteImgTag} alt="" />
							<h2 className="text-[1.625rem] text-[#141414] font-[manrope] font-semibold tracking-[2%] leading-[140%]">
								{testimony.quotes}
							</h2>
						</div>
						<div className="landing-testimonial-author flex items-center gap-2">
							<div className="landing-testimonial-avatar">
								<Image src={testimony.img} alt="" />
							</div>

							<div className="flex flex-col gap-2 text-[#5B5B5B] text-[0.875rem] font-[manrope] tracking-[2%] leading-[140%]">
								<span>{testimony.name}</span>
								<span>{testimony.position}</span>
							</div>
						</div>
					</div>
				))}
			</div>
			<div className="landing-impact-heading text-center text-[1.75rem] font-[manrope] font-semibold leading-[140%] tracking-[0%]">
				<h2>Strata works with the tools your team already uses</h2>
			</div>
			<div className="landing-impact-logos border-y border-[#D0D0D0]">
				<div className="landing-impact-track">
					{[0, 1].map((copy) => (
						<div
							className="landing-impact-logo-set"
							aria-hidden={copy === 1}
							key={copy}
						>
							{impactSecLogos.map((logo, i) => (
								<div className="landing-impact-logo" key={`${copy}-${i}`}>
									<Image src={logo} alt="" />
								</div>
							))}
						</div>
					))}
				</div>
			</div>
			<div className="landing-impact-note text-center font-[manrope] font-semibold leading-[140%] text-[0.875rem] text-[#808080]">
				<p>More integrations coming soon...</p>
			</div>
		</section>
	);
};

export default LandingImpactSection;
