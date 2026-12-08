import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import { PiedDePage } from "./components/Sections";

import Acceuil from "./pages/Acceuil";
import Agriculteurs from "./pages/Agriculteurs";
import Detaillants from "./pages/Detaillants";
import Apropos from "./pages/Apropos";
import Contacts from "./pages/Contacts";

// Remet le scroll en haut lors d'un changement de page
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Structure commune à toutes les pages
function Layout() {
  return (
    <div className="min-h-screen flex flex-col font-['Roboto_Flex',system-ui,sans-serif] font-light">
      {/* <Navbar /> */}
      <main className="flex-1">
        <Outlet />
      </main>
      {/* <PiedDePage /> */}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Acceuil />} />
          <Route path="agriculteurs" element={<Agriculteurs />} />
          <Route path="detaillants" element={<Detaillants />} />
          <Route path="a-propos" element={<Apropos />} />
          <Route path="contact" element={<Contacts />} />
          <Route path="*" element={<Acceuil />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}