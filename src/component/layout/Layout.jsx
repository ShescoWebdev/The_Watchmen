import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

function Layout() {

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1c2333] transition-colors duration-500 dark:bg-[#05070f] dark:text-white">
      {/* <Loader />
      <ScrollToTop /> */}
      {/* <RouteMeta /> */}
      <Navbar />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;