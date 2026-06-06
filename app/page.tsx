import { CountryCard } from "./components/country-card/CountryCard";
import { getCountries } from "./lib/countries";
import { SearchBar } from "./components/search-bar/SearchBar";
import { applyCountryFilters } from "./lib/applyCountryFilters";

import styles from "./page.module.css";
import { FilterSelect } from "./components/filter-select/FilterSelect";

interface HomeProps {
  searchParams: Promise<{
    search?: string;
    sort?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const countries = await getCountries();

  return (
    <main className={styles.main}>
      <SearchBar />
      <FilterSelect
        value={params.sort ?? ""}
        options={[{value: "", label: "None"}, {value: "name-asc", label: "Name (A-Z)"}, {value: "name-desc", label: "Name (Z-A)"}]}
        paramKey="sort"
        title="Sort by"
      />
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
