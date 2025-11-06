import React from "react";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import MapEmbed from "./MapEmbed";

export default function Contact() {
  return (
    <section className="py-5" id="Contact">
      <div className="container">
        <h4 className="text-center font-weight-bold section-title">CONTACT US</h4>
        <div className="custom-line"></div>
        <p className="text-center text-muted mb-4">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit...
        </p>
        <div className="row align-items-start">
          <div className="col-lg-6">
            <ContactInfo />
            <h5 className="mt-3">Make An Appointment</h5>
            <ContactForm />
          </div>
          <div className="col-lg-6 mt-4 mt-lg-0">
            <MapEmbed />
          </div>
        </div>
      </div>
    </section>
  );
}
