import type { Country } from "../types/country";

interface GraphQLError {
  message: string;
}

interface CountriesData {
  countries: Country[];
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

  return json.data?.countries ?? [];
}
