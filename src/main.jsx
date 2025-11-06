import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

// Styles
import "./styles/global.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/classes.css";
import "./styles/bmi.css";
import "./styles/trainers.css";
import "./styles/purchase.css";
import "./styles/reviews.css";
import "./styles/footer.css";

createRoot(document.getElementById("root")).render(<App />);
