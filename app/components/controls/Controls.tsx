"use client"

import { useState } from "react";

import { SearchBar } from "../search-bar/SearchBar";
import { FiltersButton } from "../filters/filters-button/FiltersButton";
import { Filters } from "../filters/Filters";
import { FiltersOverlay } from "../filters/filters-overlay/FiltersOverlay";

import styles from './Controls.module.css';

interface ControlsProps {
	params: {
		search?: string;
		sort?: string;
		continent?: string | string[];
		language?: string | string[];
	},
	continents: string[];
	languages: string[];
}

export function Controls({ params, continents, languages }: ControlsProps) {
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);

	const onClose = () => {
		setIsOverlayOpen(false);
	}
	
	return (
		<>
			<div className={styles.controls}>
				{isOverlayOpen && <FiltersOverlay params={params} continents={continents} languages={languages} onClose={onClose} />}
				<SearchBar />
				<FiltersButton onClick={() => setIsOverlayOpen(true)} />
				
				<div className={styles.desktopOnly}>
					<Filters params={params} continents={continents} languages={languages} />
				</div>
			</div>
			<div className={styles.desktopSpacer} aria-hidden="true" />
		</>)
}
