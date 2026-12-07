import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import DashboardSidebar from "../components/shared/DashboardSidebar";
import DashboardTopbar from "../components/shared/DashboardTopbar";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const sidebarCloseButtonRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (sidebarOpen) sidebarCloseButtonRef.current?.focus();
  }, [sidebarOpen]);

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && sidebarOpen) {
      setSidebarOpen(false);
      menuButtonRef.current?.focus();
    }
  };

  return (
    <div
      className="dashboard-theme min-h-screen lg:grid lg:grid-cols-[300px_minmax(0,1fr)]"
      onKeyDown={handleKeyDown}
    >
      <DashboardSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        closeButtonRef={sidebarCloseButtonRef}
      />

      {sidebarOpen && (
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="dashboard-sidebar-overlay fixed inset-0 z-40 lg:hidden"
          aria-label="Close dashboard navigation"
        />
      )}

      <section className="dashboard-main-shell min-w-0">
        <DashboardTopbar
          onMenuClick={() => setSidebarOpen(true)}
          menuButtonRef={menuButtonRef}
          menuOpen={sidebarOpen}
        />

        <main className="dashboard-main min-h-[calc(100vh-76px)] p-4 sm:p-6 xl:p-8">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </section>
    </div>
  );
};

export default DashboardLayout;