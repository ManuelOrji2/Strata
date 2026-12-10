"use client";

import Logo from "@/app/_components/Logo/Logo";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import dropdownIcon from "@/public/dropdownicon.png";

const Navigation = () => {
	return (
		<div className="landing-navigation absolute left-0 top-0 z-10 flex items-center justify-center border-b bg-[#FFFCF2] border-[#D0D0D0] w-full">
			<nav className="landing-navigation-inner container m-auto flex items-center justify-between border-x border-[#D0D0D0] px-8">
				<Link className="landing-navigation-brand cursor-pointer outline-none" href="/">
					<Logo />
				</Link>
				<div className="landing-navigation-links flex items-center gap-8 justify-between">
					<Link href="" className="flex items-center gap-2 cursor-pointer">
						<span>PRODUCT</span>
						<Image src={dropdownIcon} alt="" />
					</Link>
					<Link href="" className="cursor-pointer">
						PRICING
					</Link>
					<Link href="" className="cursor-pointer">
						INTEGRATION
					</Link>
					<Link href="" className="flex items-center gap-2 cursor-pointer">
						<span>RESOURCES</span>
						<Image src={dropdownIcon} alt="" />
					</Link>
				</div>
				<div className="landing-navigation-actions flex items-center justify-between gap-2.5 text-[0.8rem]">
					<button className="text-[#656565] text-[0.8rem] cursor-pointer">
						LOG IN
					</button>
					<button className="bg-[#A9E1FF] text-[#141414] px-5 py-3 cursor-pointer">
						START FREE TRIAL
					</button>
				</div>
				<details className="landing-mobile-nav">
					<summary aria-label="Open navigation menu">
						<Menu aria-hidden="true" />
					</summary>
					<div className="landing-mobile-nav-menu">
						<Link href="">PRODUCT</Link>
						<Link href="">PRICING</Link>
						<Link href="">INTEGRATION</Link>
						<Link href="">RESOURCES</Link>
						<div className="landing-mobile-nav-actions">
							<button type="button">LOG IN</button>
							<button type="button">START FREE TRIAL</button>
						</div>
					</div>
				</details>
			</nav>
		</div>
	);
};

export default Navigation;

// const [scrolled, setScrolled] = useState(false);

// 	useEffect(() => {
// 		const handleScroll = () => {
// 			setScrolled(window.scrollY >= 10);
// 		};

// 		window.addEventListener("scroll", handleScroll);
// 		return () => window.removeEventListener("scroll", handleScroll);
// 	}, []);
