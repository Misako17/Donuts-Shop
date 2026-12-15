import Link from "next/link";
import styles from "./status.module.css";

export default function NotFound() {
  return (
    <div className={styles.container}>
         <img src="/assets/mtirala-donati.png" alt="Crying donut" className={styles.image} />

      <h2 className={styles.title}>404 - Page Not Found</h2>
      <p className={styles.text}>
        Oops! This donut has already been eaten or the page does not exist.
      </p>
      <Link href="/" className={styles.button}>
        Back to Home
      </Link>
    </div>
  );
}
