import type { FC } from "react";
import type { ISection } from "../../interfaces/section.interface.ts";
import styles from "./Section.module.css";

const Section: FC<ISection> = ({ id, children, sectionStyle }) => {
  return (
    <section id={id} className={styles.section} style={sectionStyle}>
      {children}
    </section>
  );
};
export default Section;
