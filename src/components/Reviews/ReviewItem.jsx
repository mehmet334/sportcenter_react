import React from "react";

export default function ReviewItem({ name, role, text, img }) {
  return (
    <div className="media">
      <img src={img} className="rounded-circle mr-3" alt={name} width="60" height="60" />
      <div className="media-body">
        <h6 className="mt-0 mb-0 font-weight-bold">{name}</h6>
        <small className="text-muted">{role}</small>
        <div className="testimonial">{text}</div>
      </div>
    </div>
  );
}
