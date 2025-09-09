import type { FC } from "react";
import type { SectionProps } from "../../../interfaces/section.interface.ts";
import styles from "./Home.module.css";

const Home: FC<SectionProps> = ({ title, children }) => {
  return (
      <div className={styles.imageBackGround}>
        {title && <h2 className={styles.title}>{title}</h2>}
        {children}
      </div>

  );
};
export default Home;
