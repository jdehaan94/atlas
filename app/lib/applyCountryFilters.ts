import type { Country } from "../types/country";

interface ApplyCountryFiltersProps {
  countries: Country[];
  params: {
		search?: string;
    continent?: string;
    sort?: string;
  };
}

export function applyCountryFilters({
  countries,
  params,
}: ApplyCountryFiltersProps): Country[] {
  const { search, sort } = params;

  const searchCountries = (countries: Country[], value?: string) => {
    const normalizedSearch = value?.trim().toLowerCase();
    if (!normalizedSearch) {

      return countries;
    }

    return countries.filter((country) =>
      country.name.toLowerCase().includes(normalizedSearch)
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

  const searched = searchCountries(countries, search);
  const sorted = sortCountries(searched, sort);


  return sorted;
}
