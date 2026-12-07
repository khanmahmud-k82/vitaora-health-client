import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt2 } from "react-icons/hi";
import { FaHome } from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import ThemeToggle from "../common/ThemeToggle";

const DashboardTopbar = ({ onMenuClick, menuButtonRef, menuOpen }) => {
  const { user } = useAuth();
  const location = useLocation();

  const pageTitles = {
    "/dashboard/admin": "Admin Dashboard",
    "/dashboard/admin/manage-users": "Manage Users",
    "/dashboard/admin/manage-doctors": "Manage Doctors",
    "/dashboard/admin/manage-departments": "Departments",
    "/dashboard/admin/manage-appointments": "Appointments",
    "/dashboard/admin/manage-payments": "Payments",

    "/dashboard/doctor": "Doctor Dashboard",
    "/dashboard/doctor/my-appointments": "My Appointments",
    "/dashboard/doctor/patient-details": "Patient Details",
    "/dashboard/doctor/write-prescription": "Write Prescription",

    "/dashboard/patient": "Patient Dashboard",
    "/dashboard/patient/book-appointment": "Book Appointment",
    "/dashboard/patient/my-appointments": "My Appointments",
    "/dashboard/patient/my-prescriptions": "My Prescriptions",
    "/dashboard/patient/payment-history": "Payment History",

    "/dashboard/receptionist": "Receptionist Dashboard",
    "/dashboard/receptionist/register-patient": "Register Patient",
    "/dashboard/receptionist/appointment-requests": "Appointment Requests",
    "/dashboard/receptionist/appointments": "Appointments",
    "/dashboard/receptionist/payment-update": "Payment Update",
  };

  const currentTitle = pageTitles[location.pathname] || "Dashboard";

  return (
    <header className="dashboard-topbar sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-3 px-4 py-3 sm:px-6 xl:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={onMenuClick}
          aria-label="Open dashboard navigation"
          aria-controls="dashboard-sidebar"
          aria-expanded={menuOpen}
          className="dashboard-menu-button flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-extrabold transition lg:hidden"
        >
          <HiMenuAlt2 className="text-xl" />
          <span>Menu</span>
        </button>

        <div className="min-w-0">
          <p className="dashboard-topbar__eyebrow hidden capitalize sm:block">
            {user?.role || "Care"} workspace
          </p>
          <h2 className="dashboard-topbar__title truncate text-lg font-black sm:text-xl">
            {currentTitle}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle className="dashboard-theme-toggle" />
        <Link
          to="/"
          aria-label="Open the Vitaora Health website"
          className="dashboard-website-link flex h-10 items-center justify-center gap-2 rounded-xl px-3 text-sm font-extrabold transition"
        >
          <FaHome />
          <span className="hidden sm:inline">Website</span>
        </Link>

        <div className="dashboard-user-chip flex items-center gap-2 rounded-full p-1 sm:px-3 sm:py-1.5">
          {user?.image ? (
            <img
              src={user.image}
              alt=""
              className="h-8 w-8 rounded-full object-cover"
            />
          ) : (
            <span className="dashboard-user-chip__avatar flex h-8 w-8 items-center justify-center rounded-full text-sm font-black">
              {user?.name?.charAt(0)?.toUpperCase()}
            </span>
          )}

          <div className="hidden leading-tight sm:block">
            <h4 className="dashboard-user-chip__name text-xs font-black">
              {user?.name}
            </h4>
            <p className="dashboard-user-chip__role text-[11px] capitalize">
              {user?.role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardTopbar;