import Link from "next/link";
import type { Country } from "../../types/country";

interface CountryCardProps {
  country: Country;
}

export function CountryCard({ country }: CountryCardProps) {
  return <Link href={`/country/${country.code}`}>
    <h2>{country.name}</h2>
    <p>{country.emoji}</p>
    <p>Capital: {country.capital ?? "Unknown"}</p>
    <p>Continent: {country.continent.name}</p>
  </Link>
}
