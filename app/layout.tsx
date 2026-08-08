import Link from "next/link";
import './globals.css';
import styles from './layout.module.css';
import { Metadata } from "next";
import { title } from "process";

export const metadata : Metadata= {
  title: 'My Portfolio',
  description: 'Welcome to my portfolio'

};

export default function rootlayout( {children}: {children: React.ReactNode}){
  return(
    <html lang="en">
      <body>
        <header className={styles.header}>
<div className={styles.logo}>MyPortfolio</div>
          <nav className={styles.nav}>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

<main className={styles.main}>{children}</main>


        <footer className={styles.footer}>
          <p>© 2026 Developer Portfolio</p>
        </footer>
      </body>
    </html>
  )
}