import React from "react";
import TrainerGrid from "./TrainerGrid";

const DATA = [
  { name: "Jane Doe", role: "Cardio Trainer", img: "/images/trainer1.jpg" },
  { name: "John Smith", role: "Strength Coach", img: "/images/trainer2.jpg" },
  { name: "Alex Lee", role: "Crossfit Trainer", img: "/images/trainer3.jpg" }
];

export default function Trainers() {
  return (
    <section className="py-5" id="Trainer" style={{ background: "#F1F8FF" }}>
      <div className="container">
        <h4 className="text-center font-weight-bold section-title">OUR BEST TRAINERS</h4>
        <div className="custom-line"></div>
        <p className="text-center text-muted mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit...
        </p>

        <TrainerGrid trainers={DATA} />
      </div>
    </section>
  );
}
