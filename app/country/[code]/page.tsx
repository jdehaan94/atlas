import Image from "next/image";
import Link from "next/link";
import { getCountryByCode } from "../../lib/countries";
import type { LucideIcon } from "lucide-react";
import {
	Globe,
	Building2,
	Coins,
	Languages,
	BookOpenText,
	MapPinned,
	Images,
	Plane,
} from "lucide-react";
import { DetailList } from "../../components/detail-list/DetailList";
import type { DetailListRow } from "../../components/detail-list/DetailList";
import type { ReactNode } from "react";

import styles from "./page.module.css"

interface CountryPageProps {
	params: Promise<{
		code: string;
	}> 
};

interface ResourceRow {
	label: string;
	name: string;
	href: string;
	icon: LucideIcon;
}

interface SectionCardProps {
	title: string;
	titleId: string;
	children: ReactNode;
}

function SectionCard({ title, titleId, children }: SectionCardProps) {
	return (
		<section className={styles.section} aria-labelledby={titleId}>
			<h2 className={styles.sectionTitle} id={titleId}>
				{title}
			</h2>
			<div className={styles.panel}>{children}</div>
		</section>
	);
}

function formatRowValue(value: string | string[]): string {
	if (Array.isArray(value)) {
		return value.length ? value.join(", ") : "Unknown";
	}

	return value || "Unknown";
}

function ResourceAnchor({ href, name }: { href: string; name: string }) {
	return (
		<a
			className={styles.resourceLink}
			href={href}
			target="_blank"
			rel="noreferrer"
		>
			{name}
			<Image
				src="/arrow.svg"
				alt=""
				aria-hidden
				width={16}
				height={16}
				className={styles.resourceArrow}
			/>
		</a>
	);
}

export default async function CountryPage({ params} : CountryPageProps) {
	const { code } = await params;
	const countryData = await getCountryByCode(code);
	const languageNames = countryData.languages.map((language) => language.name);
	const encodedCountryName = encodeURIComponent(countryData.name);
	const resources: ResourceRow[] = [
		{
			label: "Encyclopedia",
			name: "Wikipedia",
			href: `https://en.wikipedia.org/wiki/${encodedCountryName}`,
			icon: BookOpenText,
		},
		{
			label: "Geography",
			name: "Google Maps",
			href: `https://www.google.com/maps/search/?api=1&query=${encodedCountryName}`,
			icon: MapPinned,
		},
		{
			label: "Photos",
			name: "Google Images",
			href: `https://www.google.com/search?tbm=isch&q=${encodedCountryName}`,
			icon: Images,
		},
		{
			label: "Travel",
			name: "Wikivoyage",
			href: `https://en.wikivoyage.org/wiki/${encodedCountryName}`,
			icon: Plane,
		},
	];

	const rows: DetailListRow[] = [
		{ id: "capital", label: "Capital", value: formatRowValue(countryData.capital ?? "Unknown"), icon: Building2 },
		{ id: "continent", label: "Continent", value: formatRowValue(countryData.continent.name), icon: Globe },
		{ id: "currencies", label: "Currencies", value: formatRowValue(countryData.currency), icon: Coins },
		{ id: "languages", label: "Languages", value: formatRowValue(languageNames), icon: Languages },
	];

	const resourceRows: DetailListRow[] = resources.map((resource) => ({
		id: resource.label.toLowerCase(),
		label: resource.label,
		icon: resource.icon,
		value: <ResourceAnchor href={resource.href} name={resource.name} />,
	}));

	return (
		<div className={styles.page}>
			<Link href="/" className={styles.backLink}>
				<Image
					src="/arrow.svg"
					alt=""
					aria-hidden
					width={16}
					height={16}
					className={styles.backArrow}
				/>
				Back to all countries
			</Link>
			<h1 className={styles.pageTitle}>
				{countryData.emoji} {countryData.name}
			</h1>

			<div className={styles.topGrid}>
				<SectionCard title="Country information:" titleId="country-information-title">
					<DetailList
						rows={rows}
						variant="page"
					/>
				</SectionCard>

				<SectionCard title="Resources:" titleId="resources-title">
					<DetailList
						rows={resourceRows}
						variant="page"
					/>
				</SectionCard>
			</div>

			<SectionCard
				title={`Other countries in ${countryData.continent.name}:`}
				titleId="related-countries-title"
			>
				<p className={styles.relatedDescription}>
					Other countries in {countryData.continent.name} will be shown here.
				</p>
			</SectionCard>
			</div>
	)
};