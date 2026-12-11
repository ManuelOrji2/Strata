"use client";

import "@/app/globals.css";
import Image, { StaticImageData } from "next/image";
import rightArrow from "@/public/right arrow.png";

// Hero Section Icons and Image imports
import acmeLogo from "@/public/acme.png";
import lumenLogo from "@/public/lumen.png";
import tupleLogo from "@/public/tuple.png";
import everestLogo from "@/public/everest.png";
import northridgeLogo from "@/public/northridge.png";
import cloudonixLogo from "@/public/cloudonix.png";
import heroImg from "@/public/HomePageHero image.png";

const heroLogos = [
	lumenLogo,
	tupleLogo,
	everestLogo,
	northridgeLogo,
	cloudonixLogo,
];

const LandingHero = () => {
	return (
		<section className="landing-section landing-hero container mx-auto border-x border-[#D0D0D0]">
			<div className="landing-hero-content font-[manrope] flex items-center flex-col gap-8">
				<h1 className="landing-hero-title text-[#141414] text-center font-semibold leading-[115%] tracking-normal">
					Strategy without the
					<br className="landing-desktop-break" /> chaos
				</h1>
				<p className="landing-hero-description text-[#808080] text-[0.875rem] text-center tracking-[2%]">
					Strata helps growing teams define priorities, align initiatives, and
					execute with clarity. Turn strategy into structured plans everyone can
					act on.
				</p>
				<div className="landing-hero-actions flex items-center">
					<button className="bg-[#A9E1FF] text-[12px] px-5 py-3 text-[#141414] font-[Geist Mono] cursor-pointer">
						START FREE TRIAL
					</button>
					<button className="text-[12px] px-5 py-3 text-[#141414] font-[Geist Mono] cursor-pointer flex items-center gap-1">
						<span>BOOK DEMO</span>
						<Image src={rightArrow} alt="" />
					</button>
				</div>
				<div className="landing-hero-visual w-full relative">
					<Image
						className="object-cover"
						loading="eager"
						src={heroImg}
						fill
						alt=""
					/>
				</div>
			</div>
			<div className="landing-hero-trust">
				<p className="font-[Geist Mono] text-[0.8rem] text-center text-[Gray] py-6">
					TRUSTED BY STRATEGY-FOCUS TEAMS
				</p>
				<div className="landing-hero-logos border-y border-[#D0D0D0]">
					<div className="landing-hero-track">
						{[0, 1].map((copy) => (
							<div
								className="landing-hero-logo-set"
								aria-hidden={copy === 1}
								key={copy}
							>
								{[acmeLogo, ...heroLogos].map((heroLogo, i) => (
									<div className="landing-hero-logo" key={`${copy}-${i}`}>
										<Image src={heroLogo} alt="" />
									</div>
								))}
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default LandingHero;
