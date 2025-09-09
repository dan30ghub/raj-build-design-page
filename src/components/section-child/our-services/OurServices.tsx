import type { FC } from "react";
import type { SectionChildProps } from "../../../interfaces/section-child.interfaces.ts";
import styles from "./OurServices.module.css";
import Card from "../../../components/card/Card.tsx";

const OurServices: FC<SectionChildProps> = ({ title }) => {
  return (
      <div className={styles.imageBackGround}>
        <div className={styles.content}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {/* {children} */}
           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(30.3%, 1fr))", gap: "1rem" }}>
              <Card title="Planning" description="Every great build starts with a solid plan. Our team works closely with you to create a roadmap that fits your timeline, budget, and goals—ensuring a smooth and stress-free project" />
              <Card title="Designing" description="Bring your ideas to life with stunning, practical designs tailored to your lifestyle or business needs. Our expert designers blend creativity with functionality to deliver results that impress." image="/services-designing.png" />
              <Card title="Construction" description="From start to finish, we manage every detail of the construction process—using high-quality materials and skilled workmanship to deliver results that last a lifetime." />
              <Card title="Building" description="Whether it’s residential or commercial, we build with purpose and precision. From homes to offices, we deliver projects that are not just built well—but built to inspire." image="/services-building.png" />
              <Card title="Consolidation" description="Strengthen the foundation of your existing structures. Our consolidation services ensure your property is safe, stable, and ready for the future—without compromising its integrity." image="/services-consolidation.png"/>
              <Card title="Property Selling" description="Looking to buy or sell? We make real estate simple. Our team connects buyers with quality properties and helps sellers get the best value—fast, easy, and hassle-free." image="/services-property-selling.png"/>
            </div>
        </div>
      </div>

  );
};
export default OurServices;
