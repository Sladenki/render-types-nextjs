import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "../rendering-strategies.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
