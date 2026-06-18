import type { Country } from "../types/country";

interface ApplyCountryFiltersProps {
  countries: Country[];
  params: {
		search?: string;
    continent?: string | string[];
    sort?: string;
    language?: string | string[];
  };
}

// Filter functionality module
// Single-purpose filter helpers: search, continent / language filters, sorting (s.o.c)
// Fixed flow: normalize -> filter -> sort
// Predictability -> simple to debug and test

export function applyCountryFilters({
  countries,
  params,
}: ApplyCountryFiltersProps): Country[] {
  const { search, sort, continent, language } = params;

  const normalizeToArray = (value?: string | string[]): string[] => {
    if (Array.isArray(value)) return value;
    if (value) return [value];
    return [];
  };

  // inconsistent param return types (single value: string, multiple values: array)
  const normalizedContinents = normalizeToArray(continent);
  const normalizedLanguages = normalizeToArray(language);

  const filterBySearch = (countries: Country[], value?: string) => {
    const normalizedSearch = value?.trim().toLowerCase();
    if (!normalizedSearch) {

      return countries;
    }

    return countries.filter((country) =>
      country.name.toLowerCase().includes(normalizedSearch)
    );
  };

  const filterByContinents = (countries: Country[], values: string[]) => {
    if (!values.length) return countries;
    const selected = new Set(values);
    return countries.filter((country) => selected.has(country.continent.name));
  };

  const filterByLanguages = (countries: Country[], values: string[]) => {
    if (!values.length) return countries;
    const selected = new Set(values);
    return countries.filter((country) =>
      country.languages.some((lang) => selected.has(lang.name))
    );
  };

  const sortCountries = (countries: Country[], value?: string) => {
    if (value === "name-desc") {
      return [...countries].sort((a, b) => b.name.localeCompare(a.name));
    }
    if (value === "name-asc") {
      return [...countries].sort((a, b) => a.name.localeCompare(b.name));
    }
    return countries;
  };

  const filteredBySearch = filterBySearch(countries, search);
  const filteredByContinents = filterByContinents(filteredBySearch, normalizedContinents);
  const filteredByLanguages = filterByLanguages(
    filteredByContinents,
    normalizedLanguages
  );
  const sorted = sortCountries(filteredByLanguages, sort);

  return sorted;
}
