import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Authprovider, { Authcontext } from "./contexts/Authprovider.jsx";
import { RouterProvider } from "react-router";
import { Router } from "./routers/Router.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
   <Authprovider>

      <RouterProvider router={Router}></RouterProvider>
   </Authprovider>
    
  </StrictMode>
);
