import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionCard } from "../../components/section-card/SectionCard";
import { getCountryByCode, getCountriesByContinent } from "../../lib/countries";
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
	let countryData;
	let continentCountries;

	try {
		countryData = await getCountryByCode(code);
	} catch (error) {
		if (error instanceof Error && error.message === "Country not found") {
			notFound();
		}
		throw error;
	}
	
	try {
		continentCountries = await getCountriesByContinent(countryData.continent.code);
	} catch (error) {
		throw new Error("Unable to load related countries.", {
			cause: error,
		});
	}

	const languageNames = countryData.languages.map((language) => language.name);
	const encodedCountryName = encodeURIComponent(countryData.name);
	const relatedCountries = continentCountries
		.filter((country) => country.code !== countryData.code);
	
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
				{relatedCountries.length ? (
					<ul className={styles.relatedCountriesList}>
						{relatedCountries.map((country) => (
							<li key={country.code}>
								<Link href={`/country/${country.code}`} className={styles.relatedCountryLink}>
									{country.emoji} {country.name} ({country.code})
								</Link>
							</li>
						))}
					</ul>
				) : (
					<p className={styles.relatedDescription}>
						No related countries found.
					</p>
				)}
			</SectionCard>
			</div>
	)
};
