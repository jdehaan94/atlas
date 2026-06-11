import Image from "next/image";
import Link from "next/link";
import { Globe, Building2, Coins, Languages } from "lucide-react";

import { DetailList } from "../detail-list/DetailList";
import type { DetailListRow } from "../detail-list/DetailList";
import { formatLanguagesPreview } from "../../lib/formatCountry";
import { formatCurrencyPreview } from "../../lib/formatCurrency";
import type { Country } from "../../types/country";

import styles from "./CountryCard.module.css";

interface CountryCardProps {
  country: Country;
}

export function CountryCard({ country }: CountryCardProps) {
  const languages = country.languages?.map((l) => l.name) ?? [];
  const rows: DetailListRow[] = [
    { id: "capital", label: "Capital", value: country.capital ?? "Unknown", icon: Building2 },
    { id: "continent", label: "Continent", value: country.continent.name, icon: Globe },
    { id: "currencies", label: "Currencies", value: formatCurrencyPreview(country.currency) ?? "Unknown", icon: Coins },
    {
      id: "languages",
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
      <DetailList
        rows={rows}
        variant="card"
      />
      <Link href={`/country/${country.code}`} className={styles.cta}>
        View details
        <Image
          src="/arrow.svg"
          alt=""
          aria-hidden
          width={16}
          height={16}
          className={styles.ctaArrow}
        />
      </Link>
    </article>
  );
}
