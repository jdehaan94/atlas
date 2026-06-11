"use client"

import Image from "next/image";
import { useState } from "react";
import { FilterOption } from "./filter-option/FilterOption";

import styles from "./FilterMultiSelect.module.css"

interface FilterMultiSelectProps {
	type: "continent" | "language";
	list: string[];
	selectedCount: number;
}

export function FilterMultiSelect({ list, type, selectedCount }: FilterMultiSelectProps) {
	const [isOpen, setIsOpen] = useState(false);
	const hasSelection = selectedCount > 0;
	const toggleDropdown = () => setIsOpen((prev) => !prev);
	const closeDropdown = () => setIsOpen(false);

	return (
		<div className={styles.filter}>
			<button
				className={`${styles.filterButton} ${isOpen ? styles.selectedButton : ''} ${!isOpen && hasSelection ? styles.hasSelectedBorder : ''}`}
				onClick={toggleDropdown}
				type="button"
				aria-expanded={isOpen}
			>
				{selectedCount ? <p>({selectedCount}) selected</p> : <p>Select {type}(s)</p>}
				<Image
					alt="Chevron down"
					className={isOpen ? styles.chevronOpen : ""}
					height="20"
					src="/chevron-down.svg"
					width="20"
				/>
			</button>
			{isOpen && <div className={styles.backdrop} onClick={closeDropdown} />}
			{isOpen && (
				<div className={styles.dropdownList} onClick={(event) => event.stopPropagation()}>
					{[...list].sort().map((item) => (
						<FilterOption item={item} key={item} variant={type} />
					))}
				</div>
			)}
		</div>
	)
}
