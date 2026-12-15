import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
     <div className={styles.adv}>
        <div className={styles.advText}>
          <h1>donuts</h1>
          <p>
            Every donut is crafted with love, premium ingredients, and a touch
            of sweetness.
          </p>
          <button>Get Yours Now!</button>
        </div>
        <img
          src="./assets/Screenshot_2026-11-07_235333-removebg-preview.png"
          alt="Donate img"
          className={styles.donateImg}
        />
      </div>
      <main className="options">
        <div className="pink-sirop"></div>
        <section className="options-donuts">
          <div className="type-of-donuts">
            <img
              src="./assets/Screenshot_2026-11-08_002840-removebg-preview.png"
              alt=""
              className="classic-donut-img"
            />
            <h2>classic</h2>
            <p>
              Timeless favorites made to perfection. Soft, fluffy donuts
              finished with rich, smooth glazes for a truly satisfying treat.
            </p>
            <a href="">order</a>
          </div>
          <div className="type-of-donuts">
            <img
              src="./assets/Screenshot_2026-11-08_003214-removebg-preview.png"
              alt=""
              className="adventure-donut-img"
            />
            <h2>adventure</h2>
            <p>
              For those who love to explore new flavors. Bold combinations,
              colorful creations, and exciting tastes that turn every bite into
              an adventure.
            </p>
            <a href="">Try Something New</a>
          </div>
          <div className="type-of-donuts">
            <img
              src="./assets/Screenshot_2026-11-08_003521-removebg-preview.png"
              alt=""
              className="seasons-donut-img"
            />
            <h2>seasons</h2>
            <p>
              Fresh flavors inspired by the season. Limited-edition donuts
              crafted with special ingredients and festive touches you won't
              want to miss.
            </p>
            <a href="">Discover More</a>
          </div>
        </section>
      </main>
    </>
  );
}
