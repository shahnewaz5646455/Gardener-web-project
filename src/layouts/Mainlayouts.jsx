import { Outlet, ScrollRestoration } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { use } from "react";
import { Authcontext } from "../contexts/Authprovider";

export default function Mainlayout() {
  const { darkMode } = use(Authcontext);
 

  return (
    <div data-theme={darkMode ? "light" : "dark"}>
      <header>
        <nav>
          <Navbar />
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
      <ScrollRestoration></ScrollRestoration>
    </div>
  );
}
