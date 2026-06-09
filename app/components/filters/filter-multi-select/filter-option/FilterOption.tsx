import { usePathname, useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

import styles from "./FilterOption.module.css";

interface FilterOptionProps {
	item: string;
	variant: "continent" | "language";
}

export function FilterOption({item, variant}: FilterOptionProps) {
	const router = useRouter();
	const params = useSearchParams();
	const pathname = usePathname()
	const isChecked = params.has(variant, item);


	const handleToggle = () => {
		const newParams = new URLSearchParams(params.toString());
	
		if (isChecked) {
			newParams.delete(variant, item)
		} else {
			newParams.append(variant, item);
		}
		
		router.replace(`${pathname}?${newParams}`)
	}

	return (
		<label className={styles.filterOption}>
			<input type="checkbox" className={styles.checkbox} onChange={handleToggle} checked={isChecked} />
			<span>{item}</span>
		</label>
	)
};
