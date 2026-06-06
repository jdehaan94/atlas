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

interface CountriesData {
  countries: ApiCountry[];
}

interface CountriesResponse {
  data?: CountriesData;
  errors?: GraphQLError[];
}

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

export async function getCountries(): Promise<Country[]> {
  const res = await fetch("https://countries.trevorblades.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: COUNTRIES_QUERY }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`GraphQL request failed: ${res.status}`);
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
