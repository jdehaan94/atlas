import Image from "next/image";

import styles from "./FiltersButton.module.css";

interface FiltersButtonProps {
  onClick: () => void;
}

export function FiltersButton({onClick} : FiltersButtonProps) {
  return (
    <div className={styles.filtersButton}>
      <button type="button" className={styles.button} onClick={onClick}>
        <Image
          src="/filter-icon.svg"
          alt=""
          width={20}
					height={20}
          aria-hidden
        />
        <p>Filters</p>
      </button>
    </div>
  );
}