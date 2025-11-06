import React from "react";
import NavLinks from "./NavLinks";
import JoinButton from "./JoinButton";

export default function Header() {
  return (
    <header id="header">
      <nav className="navbar navbar-expand-md container">
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img src="/images/logo.png" alt="logo" style={{ height: 52 }} />
        </a>

        <button className="navbar-toggler navbar-dark" type="button" data-toggle="collapse"
          data-target="#navCollapse" aria-controls="navCollapse" aria-expanded="false" aria-label="Menüyü Aç">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="navCollapse" className="collapse navbar-collapse">
          <ul id="navbar" className="navbar-nav ml-auto nav nav-pills">
            <NavLinks />
            <JoinButton />
          </ul>
        </div>
      </nav>
    </header>
  );
}
