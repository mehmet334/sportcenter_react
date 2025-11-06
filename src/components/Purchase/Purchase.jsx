import React from "react";
import ProductGrid from "./ProductGrid";

const PRODUCTS = [
  { title: "Kettlebell / 5kg", old: "89,99$", price: "59,99$", img: "/images/purchase1.jpg" },
  { title: "Treadmill", old: "999$", price: "899$", img: "/images/purchase2.jpg" },
  { title: "Adj. Dumbbell", old: "199$", price: "169$", img: "/images/purchase3.jpg" },
  { title: "Bottle / 3pc", old: "24,90$", price: "19,90$", img: "/images/purchase4.jpg" }
];

export default function Purchase() {
  return (
    <section className="py-5">
      <div className="container">
        <h4 className="text-center font-weight-bold section-title">PURCHASE FROM US</h4>
        <div className="custom-line"></div>
        <p className="text-center text-muted mb-4">Popüler ekipmanlar.</p>

        <ProductGrid products={PRODUCTS} />
      </div>
    </section>
  );
}
