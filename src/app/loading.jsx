import styles from './status.module.css';

export default function Loading() {
  return (
    <div className={styles.container}>
      <img src="/assets/logo.png" alt="icon donut" className={styles.image} />
      <h2 className={styles.title}>Loading...</h2>
      <p className={styles.text}>Fresh donuts are being prepared, please wait.</p>
    </div>
  );
}