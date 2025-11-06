import React from "react";

import styles from './CardFilme.module.css'
import { api } from "../../services/api";

export function CardFilme({ filme, onRemove  }) {

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <img src={`https://image.tmdb.org/t/p/w500${filme.poster_path}` } alt={filme.title} className={styles.image} />
        <h2 className={styles.title}>{filme.title}</h2>
        <p className={styles.description}>{filme.overview}</p>
      </div>
      <button onClick={onRemove} className={styles.button}>
        Remover 
      </button>
    </div>
  );
}