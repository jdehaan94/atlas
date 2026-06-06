import type { Country } from "../types/country";

interface ApplyCountryFiltersProps {
  countries: Country[];
  params: {
		search?: string;
		continent?: string;
  };
}

export function applyCountryFilters({
  countries,
  params,
}: ApplyCountryFiltersProps): Country[] {
  const normalizedSearch = params.search?.trim().toLowerCase();

  if (!normalizedSearch) {
    return countries;
  }

  return countries.filter((country) =>
    country.name.toLowerCase().includes(normalizedSearch)
  );
}
