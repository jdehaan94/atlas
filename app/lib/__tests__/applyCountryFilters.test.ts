import { describe, expect, it } from "vitest";
import type { Country } from "../../types/country";
import { applyCountryFilters } from "../applyCountryFilters";

const countries: Country[] = [
  {
    code: "AD",
    name: "Andorra",
    capital: "Andorra la Vella",
    emoji: "🇦🇩",
    currency: ["EUR"],
    continent: { code: "EU", name: "Europe" },
    languages: [{ name: "Catalan" }],
  },
  {
    code: "UG",
    name: "Uganda",
    capital: "Kampala",
    emoji: "🇺🇬",
    currency: ["UGX"],
    continent: { code: "AF", name: "Africa" },
    languages: [{ name: "English" }, { name: "Swahili" }],
  },
  {
    code: "US",
    name: "United States",
    capital: "Washington D.C.",
    emoji: "🇺🇸",
    currency: ["USD", "USN", "USS"],
    continent: { code: "NA", name: "North America" },
    languages: [{ name: "English" }],
  },
];

describe("applyCountryFilters", () => {
  it("returns all countries when no filters are set", () => {
    const result = applyCountryFilters({ countries, params: {} });
    expect(result).toEqual(countries);
  });

  it("filters by search with trim and case-insensitive matching", () => {
    const result = applyCountryFilters({
      countries,
      params: { search: "  united  " },
    });

    expect(result.map((country) => country.code)).toEqual(["US"]);
  });

  it("filters by a single continent and multiple continents", () => {
    const single = applyCountryFilters({
      countries,
      params: { continent: "Europe" },
    });
    const multiple = applyCountryFilters({
      countries,
      params: { continent: ["Europe", "Africa"] },
    });

    expect(single.map((country) => country.code)).toEqual(["AD"]);
    expect(multiple.map((country) => country.code)).toEqual(["AD", "UG"]);
  });

  it("filters by one or more languages", () => {
    const single = applyCountryFilters({
      countries,
      params: { language: "Catalan" },
    });
    const multiple = applyCountryFilters({
      countries,
      params: { language: ["English", "Catalan"] },
    });

    expect(single.map((country) => country.code)).toEqual(["AD"]);
    expect(multiple.map((country) => country.code)).toEqual(["AD", "UG", "US"]);
  });

  it("combines filters and sorting in one flow", () => {
    const result = applyCountryFilters({
      countries,
      params: {
        search: "u",
        continent: ["Africa", "North America"],
        language: "English",
        sort: "name-desc",
      },
    });

    expect(result.map((country) => country.code)).toEqual(["US", "UG"]);
  });

  it("sorts without mutating the original countries array", () => {
    const originalOrder = countries.map((country) => country.code);

    applyCountryFilters({
      countries,
      params: { sort: "name-desc" },
    });

    expect(countries.map((country) => country.code)).toEqual(originalOrder);
  });
});