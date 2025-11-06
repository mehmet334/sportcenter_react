import React from "react";

export default function ProductCard({ title, old, price, img }) {
  return (
    <div className="product-card">
      <img src={img} alt={title} />
      <div className="product-info">
        <h3>{title}</h3>
        <p className="price">
          <span className="old-price">{old}</span>
          <span className="new-price">{price}</span>
        </p>
      </div>
      <a className="btn-add" href="#"><i>🛒</i> Add To Cart</a>
    </div>
  );
}
