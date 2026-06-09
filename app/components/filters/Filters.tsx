import { FilterSelect } from "../filters/filter-select/FilterSelect";
import { FilterMultiSelect } from "../filters/filter-multi-select/FilterMultiSelect";

import styles from "./Filters.module.css"

interface FiltersProps {
	params: {
		search?: string;
		sort?: string;
		continent?: string;
		language?: string;
	},
	continents: string[];
	languages: string[];
}

export function Filters({params, continents, languages}:FiltersProps) {
	return (
		<div className={styles.filters}>
			<FilterSelect
				value={params.sort ?? ""}
				options={[{value: "", label: "None"}, {value: "name-asc", label: "Name (A-Z)"}, {value: "name-desc", label: "Name (Z-A)"}]}
				paramKey="sort"
				title="Sort by"
			/>
			<FilterMultiSelect type="continent" list={continents} />
			<FilterMultiSelect type="language" list={languages} />
		</div>
	)
}
