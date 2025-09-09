import type { FC } from "react";
import type { ISectionChild } from "../../../interfaces/section-child.interfaces.ts";
import styles from "./ContactUs.module.css";

const ContactUs: FC<ISectionChild> = ({ title }) => {
  return (
      <div className={styles.imageBackGround}>
        <div className={styles.content}>
            <div>
              {title && <h2 className={styles.title}>{title}</h2>}
            </div>
            <div>
                <div></div>
                <div></div>
                <div></div>
            </div>
            <div>

            </div>

        </div>
      </div>

  );
};
export default ContactUs;
