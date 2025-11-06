import React from "react";
import HeroBadge from "./HeroBadge";
import HeroActions from "./HeroActions";

export default function Hero() {
  return (
    <section className="hero">
      <img src="/images/hero-man.jpg" alt="hero" className="hero-bg" />
      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <HeroBadge>POWERFUL</HeroBadge>
        <h1 className="display-4 font-weight-bold">Group<br/>Practice <br/>With Trainer</h1>
        <p className="lead font-weight-bold">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nihil harum corrupti explicabo
          consequatur vero perspiciatis maiores quia id repellat!
        </p>
        <HeroActions />
      </div>
    </section>
  );
}
