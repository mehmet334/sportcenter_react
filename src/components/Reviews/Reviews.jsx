import React from "react";
import ReviewList from "./ReviewList";

const DATA = [
  {
    name: "Diet Expert",
    role: "CFO",
    text:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla, sequi quia, libero voluptatibus ducimus earum quidem minus eveniet.",
    img: "/images/client1.jpg"
  },
  {
    name: "Cardio Trainer",
    role: "CEO",
    text:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla, sequi quia, libero voluptatibus ducimus earum quidem minus eveniet.",
    img: "/images/client2.jpg"
  }
];

export default function Reviews() {
  return (
    <section className="py-5" style={{ background: "#F1F8FF" }} id="reviews">
      <div className="container">
        <h4 className="text-center font-weight-bold section-title">REVIEW CLIENT</h4>
        <div className="custom-line"></div>
        <p className="text-center text-muted font-weight-bold mb-4">
          Lorem ipsum ferendis doloremque…
        </p>

        <ReviewList reviews={DATA} />
      </div>
    </section>
  );
}
