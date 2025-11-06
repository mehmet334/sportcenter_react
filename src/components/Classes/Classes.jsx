import React, { useState } from "react";
import ClassesTabs from "./ClassesTabs";
import ClassPane from "./ClassPane";

const PANES = {
  yoga: {
    title: "Why are your Yoga?",
    desc:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni, blanditiis deserunt iusto...",
    scheduleTitle: "When comes Yoga Your Time.",
    schedule: [
      ["Saturday-Sunday", "8:00–10:00"],
      ["Monday-Tuesday", "10:00–12:00"],
      ["Wendesday-Friday", "15:00–18:00"]
    ],
    image: "/images/yoga.jpg"
  },
  group: {
    title: "Train Together. Push Harder.",
    desc: "Grup enerjisiyle motivasyon…",
    scheduleTitle: "Weekly Schedule",
    schedule: [
      ["Mon–Fri", "19:00–20:00"],
      ["Sat", "11:00–12:00"]
    ],
    image: "/images/group.webp"
  },
  solo: {
    title: "One-to-One Coaching.",
    desc: "Hedefine özel program…",
    scheduleTitle: "Available Slots",
    schedule: [
      ["Weekdays", "10:00–20:00"],
      ["Weekend", "9:00–15:00"]
    ],
    image: "/images/solo.jpg"
  },
  stretching: {
    title: "Mobility & Flexibility.",
    desc: "Esneme ve mobilite odaklı…",
    scheduleTitle: "Class Times",
    schedule: [
      ["Tue–Thu", "18:00–19:00"],
      ["Sat", "9:00–10:00"]
    ],
    image: "/images/stret.webp"
  }
};

export default function Classes() {
  const [active, setActive] = useState("yoga");

  return (
    <section className="py-5 classes-section" id="Classes">
      <div className="container">
        <h4 className="text-center font-weight-bold section-title">OUR CLASSES</h4>
        <div className="custom-line"></div>
        <p className="text-center text-muted mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, eligendi?
        </p>

        <ClassesTabs active={active} onChange={setActive} />

        <div className="tab-content">
          {Object.entries(PANES).map(([key, pane]) => (
            <div key={key} className={`tab-pane ${active === key ? "active" : ""}`}>
              <ClassPane {...pane} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
