import Image from "next/image";

import { FilterSelect } from "../filter-select/FilterSelect";
import { SearchBar } from "../search-bar/SearchBar";
import { FiltersButton } from "../filters-button/FiltersButton";
import { FilterMultiSelect } from "../filter-multi-select/FilterMultiSelect";


import styles from './Controls.module.css';

interface ControlsProps {
	params: {
		search?: string;
		sort?: string;
		region?: string;
		language?: string;
	},
	regions: string[];
	languages: string[];
}

export function Controls({params, regions, languages}:ControlsProps) {
	return (
		<div className={styles.controls}>
			<SearchBar />
			<FiltersButton />
			<FilterSelect
				value={params.sort ?? ""}
				options={[{value: "", label: "None"}, {value: "name-asc", label: "Name (A-Z)"}, {value: "name-desc", label: "Name (Z-A)"}]}
				paramKey="sort"
				title="Sort by"
			/>
			<FilterMultiSelect type="region" list={regions} />
			<FilterMultiSelect type="language" list={languages} />
		</div>)
}