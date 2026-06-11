import Link from "next/link";
import { Globe } from "lucide-react";

import styles from "./Header.module.css";

export function Header() {

	return (
	   <header className={styles.header}>
			<div className={styles.inner}>
				<Link href="/" className={styles.brand}>
					<Globe className={styles.logo} aria-hidden="true" size={36} color="white" />
					<span className={styles.title}>Atlas</span>
				</Link>
			</div>
		</header>)
}