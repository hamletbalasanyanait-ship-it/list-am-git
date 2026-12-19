import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { LikeProvider } from "./components/Home/LikeContext.jsx";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LikeProvider>
        <App />
      </LikeProvider>
    </BrowserRouter>
  </StrictMode>
);