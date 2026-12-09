import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Header from "./components/Headers/Header/Header.jsx";
import PhoneHeader from "./components/Headers/PhoneHeader/PhoneHeader.jsx";
import PhoneFooter from "./components/Headers/PhoneFooter/PhoneFooter.jsx";
import App from "./App.jsx";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header />
    <PhoneHeader />
    <RouterProvider router={router} />
    <PhoneFooter />
  </StrictMode>,
);
