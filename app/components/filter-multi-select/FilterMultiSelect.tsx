"use client"

import Image from "next/image";
import { useState } from "react";
import { FilterOption } from "./filter-option/FilterOption";

import styles from "./FilterMultiSelect.module.css"

interface FilterMultiSelectProps {
	type: "region" | "language";
	list: string[];
}

export function FilterMultiSelect({ list, type }: FilterMultiSelectProps) {
	const [isOpen, setIsOpen] = useState(false);
	const toggleDropdown = () => setIsOpen((prev) => !prev);
	const closeDropdown = () => setIsOpen(false);

	console.log("TYPE:", type)

	return (
		<div className={styles.filter}>
			<button className={`${styles.filterButton} ${isOpen ? styles.selectedButton : ''}`} onClick={toggleDropdown} type="button">
				<p>Select {type}(s)</p>
				<Image
					alt="Chevron down"
					className={isOpen ? styles.chevronOpen : ""}
					height="20"
					src="chevron-down.svg"
					width="20"
				/>
			</button>
			{isOpen && <div className={styles.backdrop} onClick={closeDropdown} />}
			{isOpen && (
				<div className={styles.dropdownList} onClick={(event) => event.stopPropagation()}>
					{[...list].sort().map((item, index) => (
						<FilterOption item={item} key={index} variant={type} />
					))}
				</div>
			)}
		</div>
	)
}
