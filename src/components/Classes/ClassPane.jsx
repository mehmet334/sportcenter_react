import React from "react";

function Schedule({ title, items }) {
  return (
    <>
      <h5 className="font-weight-bold mt-4">{title}</h5>
      <ul className="list-unstyled mb-0">
        {items.map(([day, time]) => (
          <li key={day}><strong>{day}:</strong> {time}</li>
        ))}
      </ul>
    </>
  );
}

export default function ClassPane({ title, desc, scheduleTitle, schedule, image }) {
  return (
    <div className="row align-items-center">
      <div className="col-md-6 mb-4 mb-md-0">
        <h3 className="font-weight-bold">{title}</h3>
        <p className="text-muted">{desc}</p>
        <Schedule title={scheduleTitle} items={schedule} />
      </div>
      <div className="col-md-6">
        <img src={image} className="img-fluid rounded shadow-sm" alt={title} />
      </div>
    </div>
  );
}
