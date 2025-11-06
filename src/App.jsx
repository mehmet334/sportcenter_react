import React, { useEffect } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Stats from "./components/Stats/Stats";
import Classes from "./components/Classes/Classes";
import BMI from "./components/BMI/BMI";
import Trainers from "./components/Trainers/Trainers";
import Purchase from "./components/Purchase/Purchase";
import Reviews from "./components/Reviews/Reviews";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function App() {
  // navbar scroll davranışı (tasarımla uyumlu)
  useEffect(() => {
    const onScroll = () => {
      const sc = window.scrollY > 10;
      document.body.classList.toggle("scrolled", sc);
      document.getElementById("header")?.classList.toggle("scrolled", sc);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <Stats />
      <Classes />
      <BMI />
      <Trainers />
      <Purchase />
      <Reviews />
      <Contact />
      <Footer />
    </>
  );
}
