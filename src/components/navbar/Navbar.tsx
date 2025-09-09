import type {FC} from "react";
import styles from "./Navbar.module.css";

const Navbar: FC = () => {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>RAJ Design and Build</div>
      <ul className={styles.navLinks}>
        <li onClick={() => scrollToSection("home")}>Home</li>
        <li onClick={() => scrollToSection("about")}>About Us</li>
        <li onClick={() => scrollToSection("services")}>Our Services</li>
        <li onClick={() => scrollToSection("contact")}>Contact Us</li>
      </ul>
    </nav>
  );
};

export default Navbar;
