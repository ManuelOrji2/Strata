"use client";

import Navigation from "@/app/_components/Navigation/Navigation";
import Footer from "@/app/_components/Footer/Footer";

import LandingHero from "./_components/LandingHero/LandingHero";
import LandingProblemSection from "./_components/LandingProblemSection/LandingProblemSection";
import LandingSolutionSection from "./_components/LandingSolutionSection/LandingSolutionSection";
import LandingFeaturesSection from "./_components/LandingFeaturesSection/LandingFeaturesSection";
import LandingPricingSection from "./_components/LandingPricingSection/LandingPricingSection";
import LandingImpactSection from "./_components/LandingImpactSection/LandingImpactSection";
import FaqSection from "./_components/FaqSection/FaqSection";
import ReadyToStartSection from "./_components/ReadyToStartSection/ReadyToStartSection";

export default function Home() {
	return (
		<div className="landing-site">
			<Navigation />
			<main className="landing-main">
				<LandingHero />
				<LandingProblemSection />
				<LandingSolutionSection />
				<LandingFeaturesSection />
				<LandingPricingSection />
				<LandingImpactSection />
				<FaqSection />
				<ReadyToStartSection />
			</main>
			<Footer />
		</div>
	);
}
