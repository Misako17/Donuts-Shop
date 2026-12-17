"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "./page.module.css";
import Image from "next/image";
import { useSearchParams } from "next/navigation";

const menuItems = [
  {
    id: 1,
    name: "Strawberry Sprinkle",
    category: "CLASSIC",
    price: "$3.50",
    description:
      "Classic fluffy yeast donut with rich strawberry glaze and rainbow sprinkles.",
    image: "/assets/strawberry-sprinkle.png",
  },
  {
    id: 2,
    name: "Double Chocolate",
    category: "CLASSIC",
    price: "$3.50",
    description:
      "Rich chocolate cake donut topped with smooth dark chocolate ganache.",
    image: "/assets/double-chocolate.png",
  },
  {
    id: 3,
    name: "Vanilla Dream",
    category: "CLASSIC",
    price: "$3.50",
    description:
      "Soft yeast donut dipped in sweet Madagascar vanilla bean glaze.",
    image: "/assets/vanilla-dream.png",
  },
  {
    id: 4,
    name: "Matcha Pistachio",
    category: "ADVENTURE",
    price: "$3.80",
    description:
      "Earthy Japanese matcha glaze topped with crushed roasted pistachios.",
    image: "/assets/matcha-pi.png",
  },
  {
    id: 5,
    name: "Caramel Crunch",
    category: "ADVENTURE",
    price: "$3.80",
    description:
      "Salted caramel glaze finished with crispy toffee bits and drizzle.",
    image: "/assets/caramel.png",
  },
  {
    id: 6,
    name: "Berry Blast",
    category: "SEASONS",
    price: "$3.80",
    description:
      "Tangy mixed berry glaze topped with freeze-dried raspberries.",
    image: "/assets/berry.png",
  },
  {
    id: 7,
    name: "Oreo Cookies & Cream",
    category: "ADVENTURE",
    price: "$3.80",
    description:
      "Sweet vanilla icing loaded with crushed chocolate sandwich cookies.",
    image: "/assets/oreo.png",
  },
  {
    id: 8,
    name: "Glazed Classic",
    category: "CLASSIC",
    price: "$3.00",
    description:
      "Our signature light and airy donut covered in a sweet sugar glaze.",
    image: null,
  },
  {
    id: 9,
    name: "Lemon Blueberry",
    category: "SEASONS",
    price: "$3.80",
    description:
      "Zesty lemon icing drizzled with sweet wild blueberry reduction.",
    image: "/assets/lemon-blueberry.png",
  },
  {
    id: 10,
    name: "Cinnamon Sugar",
    category: "CLASSIC",
    price: "$3.00",
    description:
      "Warm, fluffy donut generously coated in aromatic cinnamon sugar.",
    image: "/assets/cinnamon.png",
  },
  {
    id: 11,
    name: "Red Velvet",
    category: "SEASONS",
    price: "$3.80",
    description:
      "Velvety cocoa donut finished with a swirl of tangy cream cheese glaze.",
    image: "/assets/red-velvet.png",
  },
  {
    id: 12,
    name: "Coconut Almond",
    category: "ADVENTURE",
    price: "$3.80",
    description:
      "White chocolate glaze sprinkled with toasted coconut and sliced almonds.",
    image: "/assets/coconut.png",
  },
];

const categories = ["ALL", "CLASSIC", "ADVENTURE", "SEASONS", "DRINKS"];

export default function MenuPage() {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  useEffect(() => {
    async function fetchDonuts() {
      try {
        const res = await fetch("/api/donuts");
        const data = await res.json();
        setMenuItems(data);
      } catch (error) {
        console.error("Failed to fetch donuts:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDonuts();
  }, []);
  useEffect(() => {
    if (categoryFromUrl && categories.includes(categoryFromUrl)) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  const filteredItems =
    selectedCategory === "ALL"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <main className={styles.menuPage}>
      <section className={styles.heroSection}>
        <div className={styles.heroText}>
          <h1 className={styles.title}>OUR MENU</h1>
          <p className={styles.subtitle}>
            Explore our handcrafted selection of sweet, freshly baked treats.
          </p>
        </div>
        <div className={styles.heroImageWrapper}>
          <img
            src="/assets/axali-donatebi.jpg"
            alt="Freshly baked donuts"
            className={styles.heroImage}
          />
        </div>
      </section>

      <section className={styles.filterSection}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`${styles.filterBtn} ${
              selectedCategory === category ? styles.activeBtn : ""
            }`}
          >
            {category}
          </button>
        ))}
      </section>
      {loading ? (
        <p
          style={{
            textAlign: "center",
            padding: "40px",
            color: "#c11585",
            fontWeight: "bold",
          }}
        >
          Loading sweet donuts...
        </p>
      ) : filteredItems.length === 0 ? (
        <p style={{ textAlign: "center", padding: "40px", color: "#8c5875" }}>
          No items found in this category yet!
        </p>
      ) : (
        <section className={styles.gridSection}>
          {filteredItems.map((donut) => (
            <div key={donut.id} className={styles.card}>
              <Link
                href={`/menu/${donut.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              ></Link>
              <div className={styles.imageBox}>
                <Image
                  src={donut.image ? donut.image : "/assets/carielidonati.png"}
                  alt={donut.name}
                  className={styles.donutImg}
                  height={300}
                  width={300}
                />
              </div>
              <h3 className={styles.cardTitle}>{donut.name}</h3>
              <p className={styles.cardDesc}>{donut.description}</p>
              <span className={styles.price}>{donut.price}</span>
              <button className={styles.addBtn}>ADD TO CART</button>
            </div>
          ))}
        </section>
      )}
      <section className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>Craving Something Sweet?</h2>
        <Link href="/signup">
          <button className={styles.ctaBtn}>Sign Up and Order Now</button>
        </Link>
      </section>
    </main>
  );
}
