import Image from 'next/image'

import { Filters } from '../Filters'

import styles from './FiltersOverlay.module.css'

interface FiltersOverlayProps {
	params: {
		search?: string;
		sort?: string;
		continent?: string | string[];
		language?: string | string[];
	};
	continents: string[];
	languages: string[];
	onClose: () => void;
}

export function FiltersOverlay({ params, continents, languages, onClose }: FiltersOverlayProps) {

	return (
		<div className={styles.filtersOverlay}>
			<button className={styles.button} onClick={onClose} type="button">
				<Image src="/cross.svg" height={22} width={22} alt="Close filters" />
			</button>
			<Filters params={params} continents={continents} languages={languages} />
		</div>
	) 
}