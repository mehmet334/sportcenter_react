import React from "react";

const TABS = [
  { key: "yoga", label: "Yoga" },
  { key: "group", label: "Group" },
  { key: "solo", label: "Solo" },
  { key: "stretching", label: "Stretching" }
];

export default function ClassesTabs({ active, onChange }) {
  return (
    <ul className="nav nav-pills justify-content-between w-100 mb-4" id="classesTabs">
      {TABS.map((t) => (
        <li key={t.key} className="nav-item mx-2">
          <button
            className={`nav-link ${active === t.key ? "active" : ""}`}
            onClick={() => onChange(t.key)}
          >
            {t.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
