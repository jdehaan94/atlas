"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import type { ChangeEvent } from "react";

import styles from "./FilterSelect.module.css"

interface SelectOption {
  value: string;
  label: string;
}

interface FilterSelectProps {
  paramKey: string;
  options: SelectOption[];
  value?: string;
}

export function FilterSelect({
  paramKey,
  options,
  value,
}: FilterSelectProps) {
	const selectId = `${paramKey}-options`;
	const hasSelection = Boolean(value);
	const params = useSearchParams();
	const pathname = usePathname();
	const router = useRouter();
	
	const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
		const selectedValue = event.target.value.trim();
		const newParams = new URLSearchParams(params.toString())

		if (selectedValue) {
			newParams.set(paramKey, selectedValue)
		} else {
			newParams.delete(paramKey)
		}

		router.replace(`${pathname}?${newParams}`)
	}

  return (
    <div className={styles.filterSelect}>
      <select
        aria-label="Sort"
        id={selectId}
        value={value ?? ""}
        onChange={handleChange}
        className={`${styles.select} ${hasSelection ? styles.hasSelectedBorder : ""}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
