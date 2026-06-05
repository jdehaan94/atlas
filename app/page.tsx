import { Controls } from "./components/controls/Controls";
import { CountryCard } from "./components/country-card/CountryCard";
import { getCountries } from "./lib/countries";

import styles from "./page.module.css";

export default async function Home() {
  const countries = await getCountries();

  return (
    <main className={styles.main}>
      <h1>Countries</h1>
      <Controls />
      <section aria-label="Country results">
        <ul className={styles.cardsContainer}>
          {countries.map((country) => (
            <li key={country.code}>
              <CountryCard country={country} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
