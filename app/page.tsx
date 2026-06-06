import { Controls } from "./components/controls/Controls";
import { CountryCard } from "./components/country-card/CountryCard";
import { getCountries } from "./lib/countries";
import { SearchBar } from "./components/search-bar/SearchBar";
import { applyCountryFilters } from "./lib/applyCountryFilters";

import styles from "./page.module.css";

interface HomeProps {
  searchParams: Promise<{
    search?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;

  const countries = await getCountries();

  return (
    <main className={styles.main}>
      <Controls />
      <SearchBar/>
      <section aria-label="Country results">
        <ul className={styles.cardsContainer}>
          {applyCountryFilters({ countries, params }).map((country) => (
            <li key={country.code}>
              <CountryCard country={country} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
