import React from "react";
import StatGrid from "./StatGrid";
import StatCard from "./StatCard";

const DATA = [
  { value: 325, label: "Course" },
  { value: 405, label: "Work Out" },
  { value: 305, label: "Working Hour" },
  { value: 705, label: "Happy Client" }
];

export default function Stats() {
  return (
    <section style={{ background: "var(--soft)" }}>
      <div className="container py-5">
        <StatGrid>
          {DATA.map((d) => <StatCard key={d.label} {...d} />)}
        </StatGrid>
      </div>
    </section>
  );
}
