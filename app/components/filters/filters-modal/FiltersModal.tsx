import Image from 'next/image'
import { useRef, useEffect } from 'react';

import { Filters } from '../Filters'
import { Header } from '../../header/Header';

import styles from './FiltersModal.module.css'

interface FiltersModalProps {
	params: {
		search?: string;
		sort?: string;
		continent?: string | string[];
		language?: string | string[];
	};
	continents: string[];
	languages: string[];
	isOpen: boolean;
	onClose: () => void;
}

export function FiltersModal({ params, continents, languages, isOpen, onClose }: FiltersModalProps) {
	const dialogRef = useRef<HTMLDialogElement | null>(null)

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (isOpen && !dialog.open) {
			dialog.showModal();
		}

		if (!isOpen && dialog.open) {
			dialog.close();
		}
	}, [isOpen])

	return (
		<dialog
			ref={dialogRef}
			className={styles.filtersModal}
			aria-label="Filters"
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onClose={() => {
				if (isOpen) onClose();
			}}
		>
			<div className={styles.modalHeader}>
				<Header/>
				<button className={styles.button} onClick={onClose} type="button">
					<Image src="/cross.svg" height={22} width={22} alt="Close filters" />
				</button>
			</div>

			<Filters params={params} continents={continents} languages={languages} />
		</dialog>
	) 
}
