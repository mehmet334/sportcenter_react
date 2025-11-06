import React from "react";
import BMIForm from "./BMIForm";
import BMIScale from "./BMIScale";

export default function BMI() {
  return (
    <section className="bg-white py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-md-6">
            <h2 className="h2 fw-bold">BMI Calculator</h2>
            <p className="text-muted mt-3">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellendus vero cum voluptas...
            </p>

            <BMIForm />
          </div>

          <div className="col-12 col-md-6">
            <img className="img-fluid rounded-3" src="/images/BMI_1.png" alt="bmi" />
            <img className="img-fluid rounded-3" src="/images/BMI_2.png" alt="bmi" />
            <BMIScale />
          </div>
        </div>
      </div>
    </section>
  );
}
