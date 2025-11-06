import React from "react";

export default function StatGrid({ children }) {
  return (
    <div className="row text-center">
      {React.Children.map(children, (child, i) => (
        <div className="col-6 col-md-3 mb-3">{child}</div>
      ))}
    </div>
  );
}
