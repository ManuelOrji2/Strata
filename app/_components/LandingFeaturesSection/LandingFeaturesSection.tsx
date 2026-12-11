"use client";

import "@/app/globals.css";
import Image, { StaticImageData } from "next/image";
import FeaturesSecCard from "@/app/_components/FeatureSecCard/FeatureSecCard";

// Features Section Icons and Image imports
import objectiveIcon from "@/public/stash_target.png";
import visibilityIcon from "@/public/proicons_eye.png";
import initiativeIcon from "@/public/oui_layers.png";
import userOwnershipIcon from "@/public/iconoir_user.png";
import featuresImage from "@/public/featuresSection Image.png";

// The Features Section
interface featuresSecCardDetail {
	num1: {
		img: StaticImageData;
		h1: string;
		p: string;
		pw: number;
	};
	num2: {
		img: StaticImageData;
		h1: string;
		p: string;
		pw: number;
	};
}

const featuresSecCardDetailsGroup1: featuresSecCardDetail[] = [
	{
		num1: {
			img: objectiveIcon,
			h1: "Clear Objectives",
			p: "Define company priorities and turn them into structured objectives your entire team can understand and work toward.",
			pw: 333,
		},
		num2: {
			img: visibilityIcon,
			h1: "Real-Time Visibility",
			p: "See progress across teams instantly and identify risks before they slow execution.",
			pw: 258,
		},
	},
];

//pw: "w-[258px] md:"
const featuresSecCardDetailsGroup2: featuresSecCardDetail[] = [
	{
		num1: {
			img: initiativeIcon,
			h1: "Initiative Alignment",
			p: "Connect strategic initiatives to clear owners and track how work contributes to company goals.",
			pw: 305,
		},
		num2: {
			img: userOwnershipIcon,
			h1: "Ownership & Accountability",
			p: "Assign clear ownership to every initiative and ensure progress is driven by the right people.",
			pw: 265,
		},
	},
];

const LandingFeaturesSection = () => {
	return (
		<section className="landing-section landing-features container mx-auto border-x border-[#D0D0D0]">
			<div className="landing-section-heading flex flex-col items-center gap-2.5">
				<span className="text-[#141414] bg-[#F7CF49] font-medium font-[Geist Mono] text-[0.8rem] px-3 p-1.5">
					FEATURES
				</span>
				<h1 className="landing-section-title text-[40px] font-semibold font-[manrope]">
					Everything you need to execute strategy
				</h1>
				<p className="landing-section-description text-center text-[0.875rem] text-[#808080] font-medium font-[manrope]">
					Strata brings objectives, initiatives, and progress into one clear
					system for
					<br className="landing-desktop-break" /> your team.
				</p>
			</div>
			<div className="landing-feature-layout font-[manrope]">
				<div className="landing-feature-column">
					{featuresSecCardDetailsGroup1.map(
						(featuresSecCardDetailGroup1, i) => (
							<FeaturesSecCard
								key={i}
								img={featuresSecCardDetailGroup1.num1.img}
								h1={featuresSecCardDetailGroup1.num1.h1}
								p={featuresSecCardDetailGroup1.num1.p}
								pw={featuresSecCardDetailGroup1.num1.pw}
							/>
						),
					)}
					{featuresSecCardDetailsGroup1.map(
						(featuresSecCardDetailGroup1, i) => (
							<FeaturesSecCard
								key={i}
								img={featuresSecCardDetailGroup1.num2.img}
								h1={featuresSecCardDetailGroup1.num2.h1}
								p={featuresSecCardDetailGroup1.num2.p}
								pw={featuresSecCardDetailGroup1.num2.pw}
							/>
						),
					)}
				</div>
				<div className="landing-features-visual relative">
					<Image fill src={featuresImage} alt="" />
				</div>
				<div className="landing-feature-column">
					{featuresSecCardDetailsGroup2.map(
						(featuresSecCardDetailGroup2, i) => (
							<FeaturesSecCard
								key={i}
								img={featuresSecCardDetailGroup2.num1.img}
								h1={featuresSecCardDetailGroup2.num1.h1}
								p={featuresSecCardDetailGroup2.num1.p}
								pw={featuresSecCardDetailGroup2.num1.pw}
							/>
						),
					)}
					{featuresSecCardDetailsGroup2.map(
						(featuresSecCardDetailGroup2, i) => (
							<FeaturesSecCard
								key={i}
								img={featuresSecCardDetailGroup2.num2.img}
								h1={featuresSecCardDetailGroup2.num2.h1}
								p={featuresSecCardDetailGroup2.num2.p}
								pw={featuresSecCardDetailGroup2.num2.pw}
							/>
						),
					)}
				</div>
			</div>
		</section>
	);
};

export default LandingFeaturesSection;
