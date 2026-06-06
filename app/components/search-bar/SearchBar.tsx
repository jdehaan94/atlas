"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import styles from "./SearchBar.module.css"

export function SearchBar() {
	const router = useRouter()
	const pathname = usePathname();
	const searchParams = useSearchParams();

	function handleChange(value: string) {
		const params = new URLSearchParams(searchParams.toString());

		if (value.trim()) {
			params.set("search", value.trim());
		} else {
			params.delete("search")
		}

		router.replace(`${pathname}?${params.toString()}`)
	}

	return (
		<div className={styles.searchBar}>
			<input type="search" placeholder="Search countries..." onChange={(e) => handleChange(e.target.value)} />   
    </div>
	)
}
