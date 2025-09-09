import type { FC } from "react";
import type { CardProps } from "../../interfaces/card.interface.tsx";
import styles from "./Card.module.css";

const Card: FC<CardProps> = ({ title, description, image = '/unavailable-image.jpg' }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardChildImage}>
        {image && <img src={image} alt={title} className={styles.image} />}
      </div>
      <div className={styles.cardChild}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Card;