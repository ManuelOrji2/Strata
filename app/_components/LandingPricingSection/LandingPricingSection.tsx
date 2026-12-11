"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import goodMark from "@/public/fluent-mdl2_check-mark.png";
import rightArrow from "@/public/right arrow.png";
import "@/app/globals.css";

// Pricing Section imports
import mostPopular from "@/public/most popular tag.png";
import PricingCard from "@/app/_components/PricingCard/PricingCard";

// Pricing Section

const pricingInfoListTextsGroup1 = [
	{ txt: "Custom pricing", borderBottom: "0.5px solid" },
	{
		txt: "Unlimited teams and workspaces",
		borderBottom: "0.5px solid",
	},
	{
		txt: "SSO & advanced permissions",
		borderBottom: "0.5px solid",
	},
	{ txt: "Dedicated onboarding", borderBottom: "none" },
];

const pricingInfoListTextsGroup2 = [
	{ txt: "Priority support", borderBottom: "0.5px solid" },
	{
		txt: "SLA & uptime guarantee",
		borderBottom: "0.5px solid",
	},
	{
		txt: "Custom API & integrations",
		borderBottom: "0.5px solid",
	},
	{ txt: "Audit logs & activity history", borderBottom: "none" },
];

// Pricing Card details
interface pricingCardDetail {
	free: [
		{
			img: null;
			fee: number;
			h1: string;
			list: {
				l1: string;
				l2: string;
				l3: string;
				l4: string;
			};
		},
	];
	starter: [
		{
			img: null;
			fee: number;
			h1: string;
			list: {
				l1: string;
				l2: string;
				l3: string;
				l4: string;
			};
		},
	];
	pro: [
		{
			img: StaticImageData;
			fee: number;
			h1: string;
			list: {
				l1: string;
				l2: string;
				l3: string;
				l4: string;
			};
		},
	];
	business: [
		{
			img: null;
			fee: number;
			h1: string;
			list: {
				l1: string;
				l2: string;
				l3: string;
				l4: string;
			};
		},
	];
}

const pricingCardDetails: pricingCardDetail[] = [
	{
		free: [
			{
				img: null,
				fee: 0,
				h1: "FREE",
				list: {
					l1: "No team member",
					l2: "Basic objectives tracking",
					l3: "Initiative overview",
					l4: "Weekly progress updates",
				},
			},
		],
		starter: [
			{
				img: null,
				fee: 40,
				h1: "STARTER",
				list: {
					l1: "Up to 2 team members",
					l2: "Basic objectives tracking",
					l3: "Initiative overview",
					l4: "Weekly progress updates",
				},
			},
		],

		pro: [
			{
				img: mostPopular,
				fee: 79,
				h1: "FOR SMALL TEAMS STARTING PLANNING",
				list: {
					l1: "Up to 5 team members",
					l2: "Pro objectives tracking",
					l3: "Initiative overview",
					l4: "Weekly progress updates",
				},
			},
		],
		business: [
			{
				img: null,
				fee: 100,
				h1: "BUSINESS",
				list: {
					l1: "Up to 50 team members",
					l2: "Advanced objectives tracking",
					l3: "Initiative overview",
					l4: "Weekly progress updates",
				},
			},
		],
	},
];

const LandingPricingSection = () => {
	const [tab, setTab] = useState(2);

	return (
		<section className="landing-pricing bg-[#141414]">
			<div className="landing-pricing-content container mx-auto border-x border-[#464646]">
				<div className="landing-section-heading flex flex-col items-center gap-2.5">
					<span className="text-[#141414] bg-[#F7CF49] font-medium font-[Geist Mono] text-[0.8rem] px-3 p-1.5">
						PRICING
					</span>
					<h1 className="landing-section-title text-[40px] font-semibold font-[manrope] text-[#FFFFFF]">
						Simple, transparent pricing
					</h1>
					<p className="text-center text-[0.875rem] text-[#808080] font-medium font-[manrope]">
						Start free, upgrade as your team grows. No hidden fees.
					</p>
					<div className="landing-pricing-switcher flex items-center justify-center bg-[#1F1F1F]">
						<div
							className="landing-pricing-tabs flex items-center justify-evenly gap-1 px-2 h-11.5 text-[#808080] font-[Geist Mono] text-[0.75rem]"
							role="group"
							aria-label="Select a pricing plan"
						>
							<button
								type="button"
								aria-pressed={tab === 0}
								onClick={() => setTab(0)}
								className={
									tab === 0
										? `bg-[#141414] text-[#F7CF49] cursor-pointer px-5 py-2`
										: `cursor-pointer px-5 py-2`
								}
							>
								FREE
							</button>
							<button
								type="button"
								aria-pressed={tab === 1}
								onClick={() => setTab(1)}
								className={
									tab === 1
										? `bg-[#141414] text-[#F7CF49] px-5 py-2 cursor-pointer`
										: `cursor-pointer px-5 py-2`
								}
							>
								STARTER
							</button>
							<button
								type="button"
								aria-pressed={tab === 2}
								onClick={() => setTab(2)}
								className={
									tab === 2
										? `bg-[#141414] text-[#F7CF49] px-5 py-2 cursor-pointer`
										: `cursor-pointer px-5 py-2`
								}
							>
								PRO
							</button>
							<button
								type="button"
								aria-pressed={tab === 3}
								onClick={() => setTab(3)}
								className={
									tab === 3
										? `bg-[#141414] text-[#F7CF49] px-5 py-2  cursor-pointer`
										: `cursor-pointer px-5 py-2`
								}
							>
								BUSINESS
							</button>
						</div>
					</div>
					<div className="landing-pricing-card-wrap">
						{tab === 0 &&
							pricingCardDetails.map((pricingCardDetail, i) => (
								<PricingCard
									key={i}
									img={pricingCardDetail.free[0].img}
									fee={pricingCardDetail.free[0].fee}
									h1={pricingCardDetail.free[0].h1}
									list={pricingCardDetail.free[0].list}
								/>
							))}
						{tab === 1 &&
							pricingCardDetails.map((pricingCardDetail, i) => (
								<PricingCard
									key={i}
									img={pricingCardDetail.starter[0].img}
									fee={pricingCardDetail.starter[0].fee}
									h1={pricingCardDetail.starter[0].h1}
									list={pricingCardDetail.starter[0].list}
								/>
							))}
						{tab === 2 &&
							pricingCardDetails.map((pricingCardDetail, i) => (
								<PricingCard
									key={i}
									img={pricingCardDetail.pro[0].img}
									fee={pricingCardDetail.pro[0].fee}
									h1={pricingCardDetail.pro[0].h1}
									list={pricingCardDetail.pro[0].list}
								/>
							))}
						{tab === 3 &&
							pricingCardDetails.map((pricingCardDetail, i) => (
								<PricingCard
									key={i}
									img={pricingCardDetail.business[0].img}
									fee={pricingCardDetail.business[0].fee}
									h1={pricingCardDetail.business[0].h1}
									list={pricingCardDetail.business[0].list}
								/>
							))}
					</div>
				</div>
				<div className="landing-enterprise border-t border-[#464646] font-[manrope]">
					<div className="landing-enterprise-intro text-[#808080]">
						<span className="font-[Geist Mono] font-normal">ENTERPRISE</span>
						<h2 className="text-[#FFFFFF] font-semibold text-[2.5rem] leading-[140%]">
							Built for organizations
							<br className="landing-desktop-break" /> at scale
						</h2>
						<p className="text-[0.875rem] font-medium">
							Custom plans for larger teams that need advanced security,
							<br className="landing-desktop-break" />
							flexible deployment, and dedicated supports.
						</p>
					</div>
					<div className="landing-enterprise-benefits">
						<div className="landing-enterprise-benefit-column">
							{pricingInfoListTextsGroup1.map((pricingInfoTxt, i) => (
								<div
									key={i}
									className="landing-enterprise-benefit flex items-center gap-2 text-[0.875rem] text-[#F5F5F5]"
								>
									<Image src={goodMark} alt="" />
									<span
										style={{
											borderBottom: pricingInfoTxt.borderBottom,
											borderColor: "#464646",
										}}
										className="landing-enterprise-benefit-text py-4"
									>
										{pricingInfoTxt.txt}
									</span>
								</div>
							))}
						</div>
						<div className="landing-enterprise-benefit-column">
							<div>
								{pricingInfoListTextsGroup2.map((pricingInfoTxt, i) => (
									<div
										key={i}
										className="landing-enterprise-benefit flex items-center gap-2 text-[0.875rem] text-[#F5F5F5]"
									>
										<Image src={goodMark} alt="" />
										<span
											style={{
												borderBottom: pricingInfoTxt.borderBottom,
												borderColor: "#464646",
											}}
											className="landing-enterprise-benefit-text py-4"
										>
											{pricingInfoTxt.txt}
										</span>
									</div>
								))}
							</div>
							<div className="landing-enterprise-action">
								<button className="bg-[#A9E1FF] flex items-center gap-2.5 justify-between px-5 py-4 font-[Geist mono] font-medium text-[0.75rem] cursor-pointer">
									<span>CONTACT SALES</span>
									<Image src={rightArrow} alt="" />
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default LandingPricingSection;
