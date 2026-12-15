import Link from 'next/link';
import styles from './page.module.css';


const featuresData = [
  {
    id: 1,
    title: 'Fresh Daily',
    description: 'Every donut is made fresh each day.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Premium Ingredients',
    description: 'Only high-quality ingredients are used.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l2.6 5.5 6 .9-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.2 6-.9L12 3z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Made with Love',
    description: 'Crafted carefully for the best taste.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];


const statsData = [
  { id: 1, number: '50,000+', label: 'Happy Customers' },
  { id: 2, number: '20+', label: 'Unique Flavors' },
  { id: 3, number: '5+', label: 'Years Experience' },
];

const teamData = [
  {
    id: 1,
    name: 'David Smith',
    role: 'Head Baker',
    image: '/assets/kaci-profili.jpg',
  },
  {
    id: 2,
    name: 'Emma Johnson',
    role: 'Pastry Expert',
    image: '/assets/qalis-profili.jpg',
  },
  {
    id: 3,
    name: 'Sophia Brown',
    role: 'Customer Manager',
    image: '/assets/costumer-manager.jpg',
  },
];


export default function AboutPage() {
  return (
    <main className={styles.pageWrapper}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1>ABOUT US</h1>
          <p>Crafting happiness one donut at a time since day one.</p>
        </div>
        <div className={styles.heroImg}>
          <img
            src="/assets/donut-bakeri-au.png"
            alt="Donut Bakery"
          />
        </div>
      </section>

      
      <section className={styles.story}>
        <img
          src="/assets/image_53e3f9b6.jpg"
          alt="Our Story Donuts"
        />
        <div className={styles.storyContent}>
          <h2>Our Story</h2>
          <p>
            We started with a simple idea: create fresh, delicious donuts that
            bring joy to every customer. Using premium ingredients and creative
            recipes, we make every donut with care and passion.
          </p>
        </div>
      </section>

      <section className={styles.features}>
        <h2>Why Choose Us?</h2>
        <div className={styles.cards}>
          {featuresData.map((item) => (
            <div key={item.id} className={styles.card}>
              <span className={styles.cardIcon}>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
      
      <section className={styles.stats}>
        {statsData.map((stat) => (
          <div key={stat.id} className={styles.stat}>
            <h3>{stat.number}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      <section className={styles.team}>
        <h2>Our Team</h2>
        <div className={styles.teamWrapper}>
          {teamData.map((member) => (
            <div key={member.id} className={styles.member}>
              <img src={member.image} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <h2>Ready To Taste Happiness?</h2>
        <Link href="/menu">
          <button className={styles.ctaButton}>Order Now</button>
        </Link>
      </section>
    </main>
  );
}
