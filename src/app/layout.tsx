/** @format */

import type { Metadata, Viewport } from "next";
import { Noto_Sans_Myanmar, Plus_Jakarta_Sans } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import { UserStoreProvider } from "@/store/useUserStore";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PwaManager } from "@/components/PwaManager";
import { NicknameModal } from "@/components/NicknameModal";
import { GlobalDonateModal } from "@/components/DonateModal";
import { GlobalSuggestionModal } from "@/components/SuggestionModal";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800"],
	variable: "--font-plus-jakarta",
	display: "swap",
});

const notoSansMyanmar = Noto_Sans_Myanmar({
	subsets: ["myanmar"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-noto-myanmar",
	display: "swap",
});

const SITE_URL = "https://lingo-mm.vercel.app";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: "Lingo MM — အင်္ဂလိပ်စာကို မြန်မာလို အခမဲ့လေ့လာပါ (A1–C2)",
		template: "%s | Lingo MM",
	},
	description:
		"မြန်မာလို ရှင်းလင်းလွယ်ကူစွာ အင်္ဂလိပ်စာ A1 မှ C2 အထိ အခမဲ့လေ့လာပါ — သင်ခန်းစာ ၄၃၂ ခု၊ နေ့စဉ်ဝေါဟာရ ၂,၄၀၀ လုံး၊ Speaking လေ့ကျင့်ခန်းနှင့် အဆင့်စစ်စာမေးပွဲတို့ ပါဝင်ပါသည်။",
	keywords: [
		"Lingo MM",
		"Learn English Myanmar",
		"English learning app Myanmar",
		"အင်္ဂလိပ်စာလေ့လာရန်",
		"CEFR A1 C2 Myanmar",
		"Daily English vocabulary Myanmar",
		"Free English placement test",
	],
	authors: [{ name: "Lingo MM" }],
	creator: "Lingo MM",
	alternates: {
		canonical: "/",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		type: "website",
		url: SITE_URL,
		siteName: "Lingo MM",
		locale: "en_US",
		alternateLocale: ["my_MM"],
		title: "Lingo MM — အင်္ဂလိပ်စာကို မြန်မာလို အခမဲ့လေ့လာပါ (A1–C2)",
		description:
			"A1 မှ C2 အထိ အခမဲ့ အင်္ဂလိပ်စာလေ့လာရေး App — မြန်မာလို ရှင်းပြချက်များ၊ သင်ခန်းစာ ၄၃၂ ခု၊ နေ့စဉ်ဝေါဟာရ ၂,၄၀၀ လုံးနှင့် အဆင့်စစ် Placement Test ဖြင့် နေ့စဉ်လေ့လာလိုက်ပါ။",
		images: [
			{
				url: "/images/og-cover.png",
				width: 1200,
				height: 630,
				alt: "Lingo MM — Bilingual English Learning Platform for Myanmar Learners",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Lingo MM — အင်္ဂလိပ်စာကို မြန်မာလို အခမဲ့လေ့လာပါ (A1–C2)",
		description:
			"A1 မှ C2 အထိ အခမဲ့ အင်္ဂလိပ်စာလေ့လာရေး App — မြန်မာလို ရှင်းပြချက်များ၊ သင်ခန်းစာ ၄၃၂ ခု၊ နေ့စဉ်ဝေါဟာရ ၂,၄၀၀ လုံးနှင့် အဆင့်စစ် Placement Test ဖြင့် နေ့စဉ်လေ့လာလိုက်ပါ။",
		images: ["/images/og-cover.png"],
	},
	manifest: "/manifest.webmanifest",
	icons: {
		icon: [
			{ url: "/favicon.ico", sizes: "any" },
			{ url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
			{ url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
			{ url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
		],
		shortcut: ["/favicon.ico"],
		apple: [
			{
				url: "/icons/apple-touch-icon.png",
				sizes: "180x180",
				type: "image/png",
			},
		],
	},
	appleWebApp: {
		capable: true,
		statusBarStyle: "default",
		title: "Lingo MM",
	},
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('mingalar-english-theme');
    var theme = (saved === 'light' || saved === 'dark')
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={`${plusJakartaSans.variable} ${notoSansMyanmar.variable}`}
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "WebApplication",
							name: "Lingo MM",
							url: "https://lingo-mm.vercel.app",
							applicationCategory: "EducationalApplication",
							operatingSystem: "Web, Android, iOS",
							inLanguage: ["en", "my"],
							offers: {
								"@type": "Offer",
								price: "0",
								priceCurrency: "USD",
							},
							description:
								"မြန်မာလို ရှင်းလင်းလွယ်ကူစွာ အင်္ဂလိပ်စာ A1 မှ C2 အထိ အခမဲ့လေ့လာပါ — သင်ခန်းစာ ၄၃၂ ခု၊ နေ့စဉ်ဝေါဟာရ ၂,၄၀၀ လုံး၊ Speaking လေ့ကျင့်ခန်းနှင့် အဆင့်စစ်စာမေးပွဲတို့ ပါဝင်ပါသည်။",
						}),
					}}
				/>
			</head>
			<body className="font-sans antialiased mesh-canvas min-h-screen flex flex-col relative">
				{/* Ambient drifting mesh orbs */}
				<div
					aria-hidden="true"
					className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
				>
					<div
						className="mesh-orb absolute -left-32 top-16 h-96 w-96 rounded-full blur-3xl opacity-60"
						style={{ background: "var(--mesh-1)" }}
					/>
					<div
						className="mesh-orb-delayed absolute right-[-10%] top-32 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-55"
						style={{ background: "var(--mesh-2)" }}
					/>
					<div
						className="mesh-orb absolute bottom-[-10%] left-[35%] h-[26rem] w-[26rem] rounded-full blur-3xl opacity-50"
						style={{ background: "var(--mesh-3)" }}
					/>
				</div>

				<AppProvider>
					<UserStoreProvider>
						<PwaManager />
						<NicknameModal />
						<GlobalDonateModal />
						<GlobalSuggestionModal />
						<Navbar />
						<main className="flex flex-1 flex-col">{children}</main>
						<Footer />
					</UserStoreProvider>
				</AppProvider>
			</body>
		</html>
	);
}
