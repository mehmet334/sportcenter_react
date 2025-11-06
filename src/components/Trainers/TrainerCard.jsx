import React from "react";

export default function TrainerCard({ name, role, img }) {
  return (
    <div className="card trainer position-relative">
      <img src={img} alt={name} />
      <div className="card-info">
        <h3 className="mb-1">{name}</h3>
        <p className="mb-0">{role}</p>
      </div>
    </div>
  );
}
