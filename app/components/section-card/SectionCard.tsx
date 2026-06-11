import type { ReactNode } from "react";

import styles from "./SectionCard.module.css";

interface SectionCardProps {
  title: string;
  titleId: string;
  children: ReactNode;
}

export function SectionCard({ title, titleId, children }: SectionCardProps) {
  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <h2 className={styles.sectionTitle} id={titleId}>
        {title}
      </h2>
      <div className={styles.panel}>{children}</div>
    </section>
  );
}
