"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import styles from "./details.module.css";

export default function DonutDetailsPage() {
  const { id } = useParams();
  const [donut, setDonut] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDonutDetails() {
      try {
        const res = await fetch("/api/donuts");
        const data = await res.json();
        const found = data.find((item) => String(item.id) === String(id));
        setDonut(found || null);
      } catch (error) {
        console.error("Error fetching donut details:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDonutDetails();
  }, [id]);

  if (loading) {
    return <main className={styles.wrapper}><p className={styles.status}>Loading donut...</p></main>;
  }

  if (!donut) {
    return (
      <main className={styles.wrapper}>
        <div className={styles.card}>
          <h2>Donut not found!</h2>
          <Link href="/menu" className={styles.backBtn}>← Back to Menu</Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.imageWrapper}>
          <Image
            src={donut.image ? donut.image : "/assets/carielidonati.png"}
            alt={donut.name}
            width={320}
            height={320}
            className={styles.image}
          />
        </div>

        <div className={styles.info}>
          <span className={styles.badge}>{donut.category}</span>
          <h1 className={styles.title}>{donut.name}</h1>
          <p className={styles.description}>{donut.description}</p>
          <p className={styles.price}>{donut.price}</p>

          <div className={styles.actions}>
            <button className={styles.orderBtn}>ADD TO CART</button>
            <Link href="/menu" className={styles.backBtn}>
              ← Back to Menu
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
