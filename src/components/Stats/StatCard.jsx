import React from "react";

export default function StatCard({ value, label }) {
  return (
    <div className="bg-white rounded shadow-sm p-4">
      <div className="h3 font-weight-bold">{value}</div>
      <div className="font-weight-bold">{label}</div>
    </div>
  );
}
