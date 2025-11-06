import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container text-center text-md-left">
        <div className="row">
          <div className="col-md-12">
            <h5 className="logo-text">
              <img src="/images/logo.png" width="220" alt="" />
            </h5>
            <p className="mt-3 text-left">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis sint at laudantium...
            </p>
          </div>
        </div>

        <div className="row">
          <div className="col-6 col-md-3 offset-md-3 mb-4 text-left">
            <h6 className="font-weight-bold">Information</h6>
            <a href="#">About Us</a>
            <a href="#Classes">Classes</a>
            <a href="#reviews">Blog</a>
            <a href="#Contact">Contact</a>
          </div>
          <div className="col-6 col-md-3 mb-4 text-left">
            <h6 className="font-weight-bold">Helpful Links</h6>
            <a href="#">Services</a>
            <a href="#">Supports</a>
            <a href="#">Terms & Condition</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
