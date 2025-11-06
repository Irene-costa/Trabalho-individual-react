import React from "react";

import styles from './CardFavorito.module.css'
import { api } from "../../services/api";

export function CardFavorito({ favorito, onRemove  }) {

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <img src={`https://image.tmdb.org/t/p/w500${favorito.poster_path}` } alt={favorito.title} className={styles.image} />
        <h2 className={styles.title}>{favorito.title}</h2>
        <p className={styles.description}>{favorito.overview}</p>
      </div>
      <button onClick={onRemove} className={styles.button}>
        Remover 
      </button>
    </div>
  );
}