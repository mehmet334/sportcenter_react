import React from "react";
import ReviewItem from "./ReviewItem";

export default function ReviewList({ reviews }) {
  return (
    <div className="row">
      {reviews.map((r) => (
        <div key={r.name} className="col-md-6 mb-4">
          <ReviewItem {...r} />
        </div>
      ))}
    </div>
  );
}
