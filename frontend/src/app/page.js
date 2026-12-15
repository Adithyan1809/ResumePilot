"use client";

import { useState } from "react";
import GuestEntry from "@/components/GuestEntry";
import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";
import styles from "./studio.module.css";

const examples = {
  "Product design": {
    title: "Product Designer",
    focus: "Make complex tools easier to use.",
    project: "Merchant reporting",
    detail: "Redesigned the reporting screen after observing how six shop owners reconciled their daily sales.",
  },
  "Frontend engineering": {
    title: "Frontend Engineer",
    focus: "Build accessible interfaces for the web.",
    project: "Reporting interface",
    detail: "Built a keyboard-accessible sales table in React and added browser tests for filtering and CSV export.",
  },
};

export default function Home() {
  const { user } = useAuth();
  const [role, setRole] = useState("Product design");
  const sample = examples[role];

  return (
    <main className={styles.studio}>
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark}>ResumePilot<span>.</span></Link>
        <Link href={user ? "/dashboard" : "/login"}>{user ? "My workspace" : "Sign in"} ↗</Link>
      </header>
      <section className={styles.spread}>
        <div className={styles.intro}>
          <h1>A résumé for<br />the role <em>you want.</em></h1>
          <p>Bring your résumé and a job description. Review the experience that fits, refine your draft, and export it for your application.</p>
          {user ? (
            <Link className={styles.cta} href="/tailor">Tailor my résumé <span aria-hidden="true">→</span></Link>
          ) : (
            <GuestEntry buttonClassName={styles.cta} />
          )}
        </div>
        <section className={styles.sample} aria-label="Interactive résumé example">
          <div className={styles.caption}>Sample résumé</div>
          <div className={styles.switcher} aria-label="Example target role" role="group">
            {Object.keys(examples).map(name => <button key={name} aria-pressed={name === role} onClick={() => setRole(name)}>{name}</button>)}
          </div>
          <article className={styles.paper} aria-live="polite">
            <h2>Alex Morgan</h2><p>{sample.title}</p>
            <h3>Selected project</h3>
            <strong>{sample.project}</strong><p>{sample.detail}</p>
          </article>
          <p className={styles.note}><b>Role requirement</b> {sample.focus}</p>
        </section>
      </section>
    </main>
  );
}
