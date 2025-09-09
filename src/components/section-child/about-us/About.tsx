import type { FC } from "react";
import type { SectionChildProps } from "../../../interfaces/section-child.interfaces.ts";
import styles from "./About.module.css";

const About: FC<SectionChildProps> = ({ title, children }) => {
  return (
      <div className={styles.imageBackGround}>
        <div className={styles.content}>
          {title && <h2 className={styles.title}>{title}</h2>}
          <p>{children}</p>
        </div>
      </div>

  );
};
export default About;
