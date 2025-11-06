import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <div className="row">
      {products.map((p) => (
        <div key={p.title} className="col-6 col-md-3 mb-4 d-flex">
          <ProductCard {...p} />
        </div>
      ))}
    </div>
  );
}
