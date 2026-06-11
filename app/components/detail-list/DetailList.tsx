import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import styles from "./DetailList.module.css";

export interface DetailListRow {
  id: string;
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
}

interface DetailListProps {
  rows: DetailListRow[];
  variant: "card" | "page";
}

export function DetailList({ rows, variant }: DetailListProps) {
  return (
    <dl className={`${styles.list} ${styles[variant]}`}>
      {rows.map((row) => (
        <div key={row.id} className={styles.row}>
          <dt className={styles.label}>
            {row.icon && (
              <row.icon size={16} className={styles.icon} aria-hidden="true" />
            )}
            {row.label}
          </dt>
          <dd className={styles.value}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
