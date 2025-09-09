import type { FC } from 'react';
import Navbar from '../components/navbar/Navbar.tsx';
import Section from "../components/section/Section.tsx";
import Footer from "../components/footer/Footer.tsx";
import Home from '../components/section-child/home/Home.tsx';
import About from '../components/section-child/about-us/About.tsx';
import OurServices from '../components/section-child/our-services/OurServices.tsx';
import ContactUs from '../components/section-child/contact-us/ContactUs.tsx';

const MainPage: FC = () => {
  return (
    <>
      <Navbar />
      <Section id="home" sectionStyle={{ backgroundColor: "rgba(64,87,109,.07)" }}>
        <Home title='Invest in your Future' />
      </Section>
      <Section id="about" sectionStyle={{ background: "#ffffffff" }}>
        <About title="ABOUT US" />
      </Section>
      <Section id="services" sectionStyle={{ background: "#000" }} >
        <OurServices title="Our Services" />
      </Section>
      <Section id="contact" sectionStyle={{ background: "#ffffffff" }}>
        <ContactUs title="CONTACT US" />
      </Section>
      <Footer />
    </>
  );
};

export default MainPage;