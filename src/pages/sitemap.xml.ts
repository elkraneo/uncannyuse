import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getAllFeatures } from "../lib/components";
import { PLATFORM_HUBS } from "../lib/platformHubs";

function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
	const base = (site?.toString() ?? "https://uncannyuse.com").replace(/\/$/, "");
	const features = await getAllFeatures();
	const claims = await getCollection("rcp-claims");

	const entries: Array<{ path: string; priority: string; changefreq: string; lastmod?: string }> = [
		{ path: "/", priority: "1.0", changefreq: "weekly" },
		...PLATFORM_HUBS.map((hub) => ({ path: `/platforms/${hub.slug}`, priority: "0.9", changefreq: "weekly" })),
		{ path: "/features/custom-component-types", priority: "0.8", changefreq: "monthly" },
		{ path: "/research/", priority: "0.8", changefreq: "weekly" },
	];

	for (const f of features) {
		entries.push({ path: `/features/${f.id}`, priority: "0.8", changefreq: "monthly" });
		if (f.rcp) {
			entries.push({ path: `/features/${f.id}/schema`, priority: "0.7", changefreq: "monthly" });
		}
	}

	for (const claim of claims) {
		entries.push({
			path: `/research/${claim.slug}/`,
			priority: "0.7",
			changefreq: "monthly",
			lastmod: claim.data.date.toISOString().slice(0, 10),
		});
	}

	const urls = entries
		.map((entry) => {
			const loc = escapeXml(`${base}${entry.path}`);
			const lastmod = entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : "";
			return `  <url><loc>${loc}</loc>${lastmod}<changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`;
		})
		.join("\n");

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
