import Link from "next/link";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Globe, Building2, Coins, Languages } from "lucide-react";

import { formatLanguagesPreview } from "../../lib/formatCountry";
import { formatCurrencyPreview } from "../../lib/formatCurrency";
import type { Country } from "../../types/country";

import styles from "./CountryCard.module.css";

interface CountryCardProps {
  country: Country;
}

interface CardRow {
  label: string;
  value: string;
  icon: LucideIcon;
}

export function CountryCard({ country }: CountryCardProps) {
  const languages = country.languages?.map((l) => l.name) ?? [];

  const rows: CardRow[] = [
    { label: "Capital", value: country.capital ?? "Unknown", icon: Building2 },
    { label: "Continent", value: country.continent.name, icon: Globe },
    { label: "Currencies", value: formatCurrencyPreview(country.currency) ?? "Unknown", icon: Coins },
    {
      label: "Languages",
      value: formatLanguagesPreview(languages),
      icon: Languages,
    },
  ];
  
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.flag} aria-hidden="true">
          {country.emoji}
        </span>
          <h2 className={styles.name}>{country.name}</h2>
        <span className={styles.code}>{country.code}</span>
      </div>
      <dl className={styles.meta}>
        {rows.map((row) => (
          <div key={row.label} className={styles.row}>
          <dt className={styles.rowLabel}>
            <row.icon size={16} className={styles.rowIcon} aria-hidden="true" />
            {row.label}
          </dt>
          <dd>{row.value}</dd>
        </div>
        ))}
      </dl>
      <Link href={`/country/${country.code}`} className={styles.cta}>
        View details
        <Image
          alt="Chevron down"
					height="20"
					src="chevron-down.svg"
					width="20"/>
      </Link>
    </article>
  );
}

