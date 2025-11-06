import React from "react";

const LinkItem = ({ id, href, children }) => (
  <li className="nav-item">
    <a id={id} className="nav-link" href={href}>{children}</a>
  </li>
);

export default function NavLinks() {
  return (
    <>
      <LinkItem id="navHome" href="#">Home</LinkItem>
      <LinkItem id="navClasses" href="#Classes">Classes</LinkItem>
      <LinkItem id="navTrainer" href="#Trainer">Trainer</LinkItem>
      <LinkItem id="navContact" href="#Contact">Contact</LinkItem>
    </>
  );
}
