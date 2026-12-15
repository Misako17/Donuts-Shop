"use client";
import React from "react";
import styles from './status.module.css'
export default function Error({ error, retry }) {
  return (
    <div className={styles.container}>
        <img src="/assets/mtirala-donati.png" alt="Crying donut" className={styles.image} />

      <h2 className={styles.title}>Oops, something burned!!!!</h2>
      <p className={styles.text}>{error.message}</p>
      <button onClick={() => retry()} className={styles.button}>Try Again</button>
    </div>
  );
}

