import type { Feature } from "../types";

export type PlatformHub = {
	slug: string;
	shortLabel: string;
	title: string;
	heading: string;
	description: string;
	kicker: string;
	filter: (f: Feature) => boolean;
};

export const PLATFORM_HUBS: PlatformHub[] = [
	{
		slug: "new-in-27",
		shortLabel: "new in 27.0",
		title: "New RealityKit Components in iOS 27, visionOS 27 & macOS 27",
		heading: "New RealityKit components in 27.0",
		description:
			"Every RealityKit component introduced in the 27.0 Apple SDKs (iOS 27, iPadOS 27, visionOS 27, macOS 27), with Reality Composer Pro support and availability.",
		kicker: "/// sdk release · 27.0",
		filter: (f) => f.era === "27.0",
	},
	{
		slug: "new-in-26",
		shortLabel: "new in 26.0",
		title: "New RealityKit Components in iOS 26, visionOS 26 & macOS 26",
		heading: "New RealityKit components in 26.0",
		description:
			"Every RealityKit component introduced in the 26.0 Apple SDKs (iOS 26, iPadOS 26, visionOS 26, macOS 26), with Reality Composer Pro support and availability.",
		kicker: "/// sdk release · 26.0",
		filter: (f) => f.era === "26.0",
	},
	{
		slug: "visionos-only",
		shortLabel: "visionOS-only",
		title: "visionOS-Only RealityKit Components",
		heading: "visionOS-only RealityKit components",
		description:
			"RealityKit components supported on visionOS that are not available on iOS or iPadOS — check platform exclusivity before designing cross-platform scenes.",
		kicker: "/// platform exclusive · visionos",
		filter: (f) => f.support.visionos.status === "y" && f.support.ios.status === "n",
	},
	{
		slug: "ios-only",
		shortLabel: "iOS-only",
		title: "iOS-Only RealityKit Components",
		heading: "iOS-only RealityKit components",
		description:
			"RealityKit components available on iOS and iPadOS that are not supported on visionOS — useful when porting ARKit/RealityKit apps to Apple Vision Pro.",
		kicker: "/// platform exclusive · ios",
		filter: (f) => f.support.ios.status === "y" && f.support.visionos.status === "n",
	},
	{
		slug: "rcp",
		shortLabel: "in RCP",
		title: "RealityKit Components in Reality Composer Pro (RCP)",
		heading: "Components in Reality Composer Pro",
		description:
			"All RealityKit components exposed in Reality Composer Pro's Add Component menu, with links to authored USDA schemas and reverse-engineering notes.",
		kicker: "/// authoring · reality composer pro",
		filter: (f) => f.rcp,
	},
];
