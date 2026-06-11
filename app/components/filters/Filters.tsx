import Link from "next/link";
import { FilterSelect } from "../filters/filter-select/FilterSelect";
import { FilterMultiSelect } from "../filters/filter-multi-select/FilterMultiSelect";
import { countSelected } from "../../lib/countSelected";

import styles from "./Filters.module.css"

interface FiltersProps {
	params: {
		search?: string;
		sort?: string;
		continent?: string | string[];
		language?: string | string[];
	},
	continents: string[];
	languages: string[];
}

export function Filters({ params, continents, languages }: FiltersProps) {
	const selectedContinentsCount = countSelected({ params, type: "continent" })
	const selectedLanguagesCount = countSelected({ params, type: "language" })

	const hasActiveFilters =
		selectedContinentsCount > 0 ||
		selectedLanguagesCount > 0 ||
		Boolean(params.search?.trim()) ||
		Boolean(params.sort);

	return (
		<div className={styles.filters}>
			<FilterSelect
				value={params.sort ?? ""}
				options={[{value: "", label: "Sort by"}, {value: "name-asc", label: "Name (A-Z)"}, {value: "name-desc", label: "Name (Z-A)"}]}
				paramKey="sort"
			/>
			<FilterMultiSelect type="continent" list={continents} selectedCount={selectedContinentsCount} />
			<FilterMultiSelect type="language" list={languages} selectedCount={selectedLanguagesCount} />
			{hasActiveFilters && (
			<Link href="/" className={styles.reset}>
				Reset
			</Link>
		)}
		</div>
	)
}
