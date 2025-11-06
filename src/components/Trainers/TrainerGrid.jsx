import React from "react";
import TrainerCard from "./TrainerCard";

export default function TrainerGrid({ trainers }) {
  return (
    <div className="row">
      {trainers.map((t) => (
        <div key={t.name} className="col-12 col-md-4 d-flex mb-4">
          <TrainerCard {...t} />
        </div>
      ))}
    </div>
  );
}
