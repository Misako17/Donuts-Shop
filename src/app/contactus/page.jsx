"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function ContactPage() {
  const [sentMessages, setSentMessages] = useState([]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "Custom donut order",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    const saved = localStorage.getItem("contactMessages");
    if (saved) {
      setSentMessages(JSON.parse(saved));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.fullName || !formData.email || !formData.message) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      const savedMsg = await res.json();
      const updated = [...sentMessages, savedMsg];
      setSentMessages(updated);
      localStorage.setItem("contactMessages", JSON.stringify(updated));
      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        subject: "Custom donut order",
        message: "",
      });
    }
  };

 
  const handleDelete = async (id) => {
    const res = await fetch("/api/contact", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      const updated = sentMessages.filter((msg) => msg.id !== id);
      setSentMessages(updated);
      localStorage.setItem("contactMessages", JSON.stringify(updated));
    }
  };

  return (
    <main className={styles.wrapper}>
      <div className={styles.headerSection}>
        <div className={styles.logoBadge}>
          <Image
            src="/assets/logo.png"
            alt="Donuts Shop Logo"
            width={84}
            height={84}
            className={styles.logoImage}
          />
        </div>
        <h1 className={styles.title}>CONTACT US</h1>
        <p className={styles.subtitle}>
          Have a question or a custom donut order? We&apos;d love to hear from you!
        </p>
      </div>

      <div className={styles.mainCard}>
        <form onSubmit={handleSubmit} className={styles.form}>
          {error && <p className={styles.errorMsg}>{error}</p>}
          {submitted && (
            <p className={styles.successMsg}>
              Thank you! Your message has been sent. We&apos;ll get back to you soon!
            </p>
          )}

          <div className={styles.inputGroup}>
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="subject">Subject</label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            >
              <option value="Custom donut order">Custom donut order</option>
              <option value="Catering & Events">Catering & Events</option>
              <option value="Feedback">Feedback</option>
              <option value="General Question">General Question</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Tell us what's on your mind... (or your custom order details)"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Send Message
          </button>
        </form>

        <div className={styles.rightColumn}>
          <div className={styles.infoBox}>
            <div className={styles.infoItem}>
              <span className={styles.iconCircle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div>
                <h3>Our Shop</h3>
                <p>123 Sweet Street, Batumi</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconCircle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <div>
                <h3>Call Us</h3>
                <p>+995 555 123 456</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconCircle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <div>
                <h3>Email Us</h3>
                <p>hello@donutsshop.com</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconCircle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <div>
                <h3>Opening Hours</h3>
                <p>Mon - Sun: 8:00 AM - 9:00 PM</p>
              </div>
            </div>
          </div>

          <div className={styles.mapBox}>
            <iframe
              title="Shop Location"
              src="https://www.google.com/"
              className={styles.mapFrame}
              loading="lazy"
            />
            <a
              href="https://www.google.com/maps/place/Batumi/@41.6240067,41.6525937,12z/data=!3m1!4b1!4m6!3m5!1s0x406786304ea2d221:0x7a3053a9e12ea967!8m2!3d41.6460978!4d41.6404899!16zL20vMGMyNmc?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapLink}
            >
              View on Google Maps
            </a>
          </div>
        </div>
      </div>

      
      {sentMessages.length > 0 && (
        <section style={{ width: "100%", maxWidth: "960px", marginTop: "30px" }}>
          <h2 style={{ color: "#7c1854", marginBottom: "15px", textAlign: "center" }}>
            Your Sent Messages ({sentMessages.length})
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {sentMessages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  background: "#ffffff",
                  padding: "16px 20px",
                  borderRadius: "18px",
                  border: "1px solid #f8d4e6",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "15px",
                }}
              >
                <div>
                  <strong style={{ color: "#c11585" }}>{msg.subject}</strong> —{" "}
                  <span style={{ color: "#7c1854", fontWeight: "bold" }}>{msg.fullName}</span> ({msg.email})
                  <p style={{ margin: "6px 0 0", color: "#8c5875", fontSize: "14px" }}>{msg.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(msg.id)}
                  style={{
                    background: "#ffe3ec",
                    color: "#c9184a",
                    border: "none",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
