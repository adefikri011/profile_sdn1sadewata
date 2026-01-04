import "../css/app.css";
import React from "react";
import { createRoot } from "react-dom/client";
import Home from "./Pages/Home";

const appElement = document.getElementById("app");

if (appElement) {
  const root = createRoot(appElement);

  root.render(
    <React.StrictMode>
      <Home />
    </React.StrictMode>
  );
} else {
  console.error("Element with id 'app' not found in the DOM");
}
