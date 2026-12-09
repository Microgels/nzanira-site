import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Acceuil from "./pages/Acceuil";
import Agriculteurs from "./pages/Agriculteurs";
import Detaillants from "./pages/Detaillants";
import APropos from "./pages/Apropos";
import Contacts from "./pages/Contacts";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col font-['Roboto_Flex',system-ui,sans-serif] font-light">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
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
          <Route path="a-propos" element={<APropos />} />
          <Route path="contact" element={<Contacts />} />
          <Route path="*" element={<Acceuil />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}