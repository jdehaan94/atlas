import type { Country } from "../types/country";

interface ApplyCountryFiltersProps {
  countries: Country[];
  params: {
		search?: string;
    region?: string | string[];
    sort?: string;
  };
}

export function applyCountryFilters({
  countries,
  params,
}: ApplyCountryFiltersProps): Country[] {
  const { search, sort, region } = params;

  let normalizedRegions: string[] = []; // region is of type string <=> one region is selected (if more; string[])
  if (Array.isArray(region)) {
    normalizedRegions = region;
  } else if (region) {
    normalizedRegions = [region];
  }

  const filterBySearch = (countries: Country[], value?: string) => {
    const normalizedSearch = value?.trim().toLowerCase();
    if (!normalizedSearch) {

      return countries;
    }

    return countries.filter((country) =>
      country.name.toLowerCase().includes(normalizedSearch)
    );
  };

  const filterByRegions = (countries: Country[], values: string[]) => {
    if (!values.length) return countries;
    const selected = new Set(values); // works 'cause we're passing normalizedRegions
    return countries.filter((country) => selected.has(country.continent.name));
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
  const filteredByRegions = filterByRegions(filteredBySearch, normalizedRegions);
  const sorted = sortCountries(filteredByRegions, sort);

  return sorted;
}
