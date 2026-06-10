"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import styles from "./SearchBar.module.css"

export function SearchBar() {
	const pathname = usePathname();
	const router = useRouter()
	const searchParams = useSearchParams();
	const searchValue = searchParams.get("search") ?? "";

	function handleChange(value: string) {
		const newParams = new URLSearchParams(searchParams.toString());

		if (value.trim()) {
			newParams.set("search", value.trim());
		} else {
			newParams.delete("search")
		}

		router.replace(`${pathname}?${newParams.toString()}`)
	}

	return (
		<div className={styles.searchBar}>
			<input
				type="search"
				placeholder="Search countries..."
				value={searchValue}
				onChange={(e) => handleChange(e.target.value)}
			/>
    </div>
	)
}
