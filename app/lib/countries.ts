import type { Country, Language } from "../types/country";

interface GraphQLError {
  message: string;
}

interface ApiCountry {
  code: string;
  name: string;
  capital?: string;
  emoji: string;
  continent: {
    code: string;
    name: string;
  };
  currency?: string | null;
  languages?: Language[] | null;
}

interface CountryData {
  country: ApiCountry | null;
}

interface CountriesData {
  countries: ApiCountry[];
}

interface ContinentData {
  continent: {
    countries: ApiCountry[];
  } | null;
}

interface CountryResponse {
  data?: CountryData;
  errors?: GraphQLError[]
  ;
}

interface CountriesResponse {
  data?: CountriesData;
  errors?: GraphQLError[];
}

interface ContinentResponse {
  data?: ContinentData;
  errors?: GraphQLError[];
}

const COUNTRY_BY_CODE_QUERY = `
  query Country($code: ID!) {
    country(code: $code) {
      code
      name
      capital
      emoji
      continent { code name}
      currency
      languages { name}
    }
  }
`;

const COUNTRIES_BY_CONTINENT_QUERY = `
  query CountriesByContinent($code: ID!) {
    continent(code: $code) {
      countries {
        code
        name
        capital
        emoji
        continent { code name }
        currency
        languages { name }
      }
    }
  }
`;

const COUNTRIES_QUERY = `
  query Countries {
    countries {
      code
      name
      capital
      emoji
      continent { code name }
      currency
      languages { name }
    }
  }
`;

function parseCurrencyCodes(currency: string | null | undefined): string[] {
  if (!currency) {
    return [];
  }

  const rawCodes = currency.split(",");
  const cleanedCodes = rawCodes.map((code) => code.trim()).filter(Boolean);

  return Array.from(new Set(cleanedCodes));
}

// Central Data Access Layer (s.o.c)
// Semantic data fetching functions (single-purpose)
// Fetch() api -> error handling -> normalization (api shape to app types)

export async function getCountries(): Promise<Country[]> {
  const res = await fetch("https://countries.trevorblades.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: COUNTRIES_QUERY }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`GraphQL request (getCountries) failed: ${res.status}`);
  }

  const json = (await res.json()) as CountriesResponse;

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  const countries = json.data?.countries ?? [];

  return countries.map((country) => {
    const { currency, languages, ...rest } = country;

    return {
      ...rest,
      currency: parseCurrencyCodes(currency),
      languages: languages ?? [],
    };
  });
}

export async function getCountryByCode(code: string): Promise<Country> {

  const res = await fetch("https://countries.trevorblades.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: COUNTRY_BY_CODE_QUERY, variables: { code } }),
    next: { revalidate: 3600 },
  })

  if (!res.ok) {
    throw new Error(`GraphQL request (getCountryByCode) failed: ${res.status}`);
  }

  const json = (await res.json()) as CountryResponse;

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  const country = json.data?.country;

  if (!country) {
    throw new Error("Country not found")
  }

  const { currency, languages, ...rest } = country;

  return {
    ...rest,
    currency: parseCurrencyCodes(currency),
    languages: languages ?? [],
  }
}

export async function getCountriesByContinent(continent: string): Promise<Country[]> {

  const res = await fetch("https://countries.trevorblades.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: COUNTRIES_BY_CONTINENT_QUERY, variables: { code: continent } }),
    next: { revalidate: 3600 },
  })

  if (!res.ok) {
    throw new Error(`GraphQL request (getCountriesByContinent) failed: ${res.status}`);
  }

  const json = (await res.json()) as ContinentResponse;

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  const countries = json.data?.continent?.countries ?? [];

  return countries.map((country) => {
    const { currency, languages, ...rest } = country;

    return {
      ...rest,
      currency: parseCurrencyCodes(currency),
      languages: languages ?? [],
    };
  })
};
