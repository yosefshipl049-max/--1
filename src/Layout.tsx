
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Footer from "./common/Footer";
import Navbar from "./common/Navbar";
import { ShopProvider } from "./context/ShopContext";
import Toast from "./common/Toast";
import NewsletterPopup from "./common/NewsletterPopup";

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: false,
      offset: 100,
      delay: 0,
      mirror: true,
      anchorPlacement: "top-bottom",
    });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname]);

  return (
    <ShopProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <Toast />

        <main data-aos="fade-up" className="flex-1">
          <Outlet />
        </main>

        <Footer />
        <NewsletterPopup />
      </div>
    </ShopProvider>
  );
}
