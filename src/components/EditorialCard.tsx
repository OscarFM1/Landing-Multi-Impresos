import Image from 'next/image';
import { FC } from 'react';
import styles from '../styles/Editorial.module.css';

export interface EditorialCardProps {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  date: string;
}

export const EditorialCard: FC<EditorialCardProps> = ({ id, title, excerpt, imageUrl, date }) => (
  <div className={`card ${styles.card}`}>
    <Image src={imageUrl} alt={title} width={400} height={180} className={styles.cardImg} />
    <div className={styles.cardBody}>
      <small className="text-muted">{new Date(date).toLocaleDateString()}</small>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardText}>{excerpt}</p>
      <a href={`/editorial/${id}`} className={`btn btn-link p-0 ${styles.readMore}`}>
        Leer más →
      </a>
    </div>
  </div>
);
