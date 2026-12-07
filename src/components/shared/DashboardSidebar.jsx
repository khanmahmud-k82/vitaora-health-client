import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  FaCalendarCheck,
  FaFilePrescription,
  FaHome,
  FaHospital,
  FaListUl,
  FaTimes,
  FaUserMd,
  FaUsers,
} from "react-icons/fa";
import { MdDashboard, MdLogout } from "react-icons/md";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import BrandMark from "../common/BrandMark";

const DashboardSidebar = ({
  sidebarOpen,
  setSidebarOpen,
  closeButtonRef,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeSidebar();

    Swal.fire({
      icon: "success",
      title: "Logged Out",
      text: "You have been logged out successfully.",
    });

    navigate("/");
  };

  const adminLinks = [
    {
      to: "/dashboard/admin",
      label: "Overview",
      icon: <MdDashboard />,
      end: true,
    },
    {
      to: "/dashboard/admin/manage-users",
      label: "Manage Users",
      icon: <FaUsers />,
    },
    {
      to: "/dashboard/admin/manage-doctors",
      label: "Manage Doctors",
      icon: <FaUserMd />,
    },
    {
      to: "/dashboard/admin/manage-departments",
      label: "Departments",
      icon: <FaHospital />,
    },
    {
      to: "/dashboard/admin/manage-appointments",
      label: "Appointments",
      icon: <FaCalendarCheck />,
    },
  ];

  const doctorLinks = [
    {
      to: "/dashboard/doctor",
      label: "Overview",
      icon: <MdDashboard />,
      end: true,
    },
    {
      to: "/dashboard/doctor/my-appointments",
      label: "My Appointments",
      icon: <FaCalendarCheck />,
    },
  ];

  const patientLinks = [
    {
      to: "/dashboard/patient",
      label: "Overview",
      icon: <MdDashboard />,
      end: true,
    },
    {
      to: "/dashboard/patient/book-appointment",
      label: "Book Appointment",
      icon: <FaCalendarCheck />,
    },
    {
      to: "/dashboard/patient/my-appointments",
      label: "My Appointments",
      icon: <FaCalendarCheck />,
    },
    {
      to: "/dashboard/patient/my-prescriptions",
      label: "My Prescriptions",
      icon: <FaFilePrescription />,
    },
  ];

  const receptionistLinks = [
    {
      to: "/dashboard/receptionist",
      label: "Overview",
      icon: <MdDashboard />,
      end: true,
    },
    {
      to: "/dashboard/receptionist/register-patient",
      label: "Register Patient",
      icon: <FaUsers />,
    },
    {
      to: "/dashboard/receptionist/appointment-requests",
      label: "Appointment Requests",
      icon: <FaCalendarCheck />,
    },
    {
      to: "/dashboard/receptionist/appointments",
      label: "Appointments",
      icon: <FaListUl />,
    },
  ];

  let dashboardLinks = patientLinks;

  if (user?.role === "admin") dashboardLinks = adminLinks;
  if (user?.role === "doctor") dashboardLinks = doctorLinks;
  if (user?.role === "receptionist") dashboardLinks = receptionistLinks;

  const linkClass = ({ isActive }) =>
    `dashboard-nav-link flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
      isActive ? "is-active" : ""
    }`;

  return (
    <aside
      id="dashboard-sidebar"
      aria-label={`${user?.role || "User"} dashboard navigation`}
      className={`dashboard-sidebar fixed left-0 top-0 z-50 flex h-screen w-[300px] flex-col overflow-y-auto px-4 py-5 text-white transition-transform duration-300 lg:sticky lg:z-20 lg:translate-x-0 ${
        sidebarOpen
          ? "translate-x-0 visible"
          : "-translate-x-full invisible lg:visible"
      }`}
    >
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          onClick={closeSidebar}
          className="flex items-center text-xl font-black text-white"
        >
          <BrandMark className="brand-mark--inverse" />
        </Link>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={closeSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <FaTimes />
        </button>
      </div>

      <div className="mb-6 rounded-3xl border border-teal-300/20 bg-gradient-to-br from-teal-500/20 to-slate-900 p-5 text-center shadow-xl">
        {user?.image ? (
          <img
            src={user.image}
            alt={user.name}
            className="mx-auto mb-3 h-20 w-20 rounded-full border-4 border-teal-300/50 object-cover"
          />
        ) : (
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full border-4 border-teal-300/50 bg-gradient-to-br from-teal-700 to-teal-400 text-3xl font-black text-white">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
        )}

        <h3 className="text-base font-black text-white">{user?.name}</h3>
        <p className="mt-1 break-words text-xs text-slate-300">{user?.email}</p>
        <span className="mt-3 inline-block rounded-full bg-teal-400/10 px-3 py-1 text-xs font-extrabold capitalize text-teal-200">
          {user?.role}
        </span>
      </div>

      <p className="dashboard-sidebar__section mb-3 px-3 text-xs font-black uppercase tracking-wider">
        Main Menu
      </p>

      <nav className="flex flex-1 flex-col gap-2" aria-label="Main menu">
        {dashboardLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={closeSidebar}
            className={linkClass}
          >
            <span className="text-lg">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 border-t border-white/10 pt-4">
        <Link
          to="/"
          onClick={closeSidebar}
          className="dashboard-nav-link flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-extrabold transition"
        >
          <FaHome className="text-lg" />
          <span>Back to Website</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="dashboard-logout-button mt-2 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-extrabold transition"
        >
          <MdLogout className="text-lg" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;