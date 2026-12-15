import Link from "next/link";
import styles from "./Header.module.css";

export default function Header({listOfLinks}) {
  return (
    <header className={styles.header}>
      <div className={styles.upperPinkSirop}></div>

      <nav className={styles.navCont}>
        <ul className={styles.navList}>
          {listOfLinks?.map((link, index, array) => {
            return (
              <li key={link.title + index} className={styles.navList}>
                <Link className={styles.navItem} href={link.path}>
                  {" "}
                  {link.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
     
    </header>
  );
}
