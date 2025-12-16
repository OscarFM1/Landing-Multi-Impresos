import styles from '../styles/Editorial.module.css';

export function EditorialHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Editorial</h1>
        <p className={styles.heroSubtitle}>
          Noticias, artículos y novedades del mundo de la impresión y el diseño.
        </p>
      </div>
    </section>
  );
}
