import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

import styles from "./FilterOption.module.css";

interface FilterOptionProps {
	item: string;
}

export function FilterOption({item }: FilterOptionProps) {
	const router = useRouter();
	const params = useSearchParams();



	return (
		<label className={styles.filterOption}>
			<input type="checkbox" className={styles.checkbox} onChange={()=>{}} />
			<span>{item}</span>
		</label>
	)
};