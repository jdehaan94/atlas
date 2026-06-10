import { CountryCard } from "./components/country-card/CountryCard";
import { getCountries } from "./lib/countries";
import { applyCountryFilters } from "./lib/applyCountryFilters";
import { Controls } from "./components/controls/Controls";

import styles from "./page.module.css";

interface HomeProps {
  searchParams: Promise<{
    search?: string;
    sort?: string;
    continent?: string | string[];
    language?: string | string[];
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const countries = await getCountries();

  const continents = Array.from(
    new Set(countries.map((country) => country.continent.name))
  ).sort((a, b) => a.localeCompare(b));

  const languageNames = countries.flatMap((country) =>
  (country.languages).map((language) => language.name)
  );

  const languages = Array.from(new Set(languageNames)).sort((a, b) =>
  a.localeCompare(b)
  );

  const filteredCountries = applyCountryFilters({ countries, params })

  return (
    <main className={styles.main}>
      <Controls params={params} continents={continents} languages={languages} />
      <section aria-label="Country results">
        <ul className={styles.cardsContainer}>
          { filteredCountries.length > 0 ? filteredCountries.map((country) => (
            <li key={country.code}>
              <CountryCard country={country} />
            </li>
          )) : <p>No countries found: try adjusting your filters.</p>
          }
        </ul>
      </section>
    </main>
  );
}
