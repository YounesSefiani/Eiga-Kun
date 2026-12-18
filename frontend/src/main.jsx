import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import connexion from "./Services/connexion.js";
import Header from "./components/Headers/Header/Header.jsx";
import PhoneHeader from "./components/Headers/PhoneHeader/PhoneHeader.jsx";
import PhoneFooter from "./components/Headers/PhoneFooter/PhoneFooter.jsx";
import App from "./App.jsx";
import MoviesPage from "./pages/MoviesPages/MoviesPage/MoviesPage.jsx";
import OneMoviePage from "./pages/MoviesPages/OneMoviePage/OneMoviePage.jsx";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/movies",
    element: <MoviesPage />,
    loader: async () => {
      try {
        const res = await connexion.get("/movies");
        return res.data;
      } catch (error) {
        console.error(error);
      }
    },
  },
  {
    path: "/movies/:id",
    element: <OneMoviePage />,
    loader: async ({ params }) => {
      try {
        const res = await connexion.get(`/movies/${params.id}/full`);
        return res.data;
      } catch (error) {
        console.error(error);
      }
    },
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header />
    <PhoneHeader />
    <RouterProvider router={router} />
    <PhoneFooter />
  </StrictMode>,
);
