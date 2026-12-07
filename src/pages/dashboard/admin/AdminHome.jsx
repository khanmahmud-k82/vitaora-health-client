import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../../config/api.js";
import {
  FaCalendarCheck,
  FaHospital,
  FaUserMd,
  FaUsers,
} from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import {
  DashboardActionCard,
  DashboardLoadError,
  DashboardPageHeader,
  DashboardStatCard,
} from "../../../components/shared/DashboardUI";


const AdminHome = () => {
  const { user, token } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    const headers = { authorization: `Bearer ${token}` };
    const request = token
      ? Promise.all([
          axios.get(`${API_URL}/users`, { headers }),
          axios.get(`${API_URL}/doctors`, { headers }),
          axios.get(`${API_URL}/departments`, { headers }),
          axios.get(`${API_URL}/manage-appointments`, { headers }),
        ])
      : Promise.reject(new Error("Your session is unavailable."));

    request
      .then(([usersResponse, doctorsResponse, departmentsResponse, appointmentsResponse]) => {
        const users = usersResponse.data.users;
        const doctors = doctorsResponse.data.doctors;
        const departments = departmentsResponse.data.departments;
        const appointments = appointmentsResponse.data.appointments;

        if (
          !usersResponse.data.success ||
          !doctorsResponse.data.success ||
          !departmentsResponse.data.success ||
          !appointmentsResponse.data.success ||
          !Array.isArray(users) ||
          !Array.isArray(doctors) ||
          !Array.isArray(departments) ||
          !Array.isArray(appointments)
        ) {
          throw new Error("The server returned an unexpected dashboard response.");
        }

        if (active) {
          setDashboardData({ users, doctors, departments, appointments });
          setError("");
        }
      })
      .catch(() => {
        if (active) {
          setDashboardData(null);
          setError(
            "The admin summary could not be loaded. Check your connection and try again."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, reloadKey]);

  const retry = () => {
    setLoading(true);
    setDashboardData(null);
    setError("");
    setReloadKey((key) => key + 1);
  };

  const stats = [
    {
      label: "Users",
      value: dashboardData?.users.length ?? null,
      helper: "Registered platform accounts",
      icon: <FaUsers />,
    },
    {
      label: "Active doctors",
      value:
        dashboardData?.doctors.filter((doctor) => doctor.status === "active")
          .length ?? null,
      helper: dashboardData
        ? `${dashboardData.doctors.filter((doctor) => doctor.status === "pending").length} awaiting approval`
        : "From the doctor directory",
      icon: <FaUserMd />,
    },
    {
      label: "Departments",
      value: dashboardData?.departments.length ?? null,
      helper: "Configured departments",
      icon: <FaHospital />,
    },
    {
      label: "Appointments",
      value: dashboardData?.appointments.length ?? null,
      helper: dashboardData
        ? `${dashboardData.appointments.filter((item) => item.status === "pending").length} pending requests`
        : "All appointment records",
      icon: <FaCalendarCheck />,
    },
  ];

  const actions = [
    {
      to: "/dashboard/admin/manage-users",
      title: "Manage users",
      description: "Review accounts and permitted role or status changes.",
      icon: <FaUsers />,
    },
    {
      to: "/dashboard/admin/manage-doctors",
      title: "Doctor approvals",
      description: "Review doctor profiles and approval status.",
      icon: <FaUserMd />,
    },
    {
      to: "/dashboard/admin/manage-departments",
      title: "Departments",
      description: "Maintain the department directory.",
      icon: <FaHospital />,
    },
    {
      to: "/dashboard/admin/manage-appointments",
      title: "Appointments",
      description: "Review appointment requests and statuses.",
      icon: <FaCalendarCheck />,
    },
  ];

  return (
    <section className="space-y-6">
      <DashboardPageHeader
        eyebrow="Administration"
        title={`Welcome, ${user?.name || "Admin"}`}
        description="A clear view of the records available to your administrator account, with direct access to the existing management workflows."
      />

      {error && <DashboardLoadError message={error} onRetry={retry} />}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <DashboardStatCard
            key={item.label}
            label={item.label}
            value={item.value}
            helper={item.helper}
            icon={item.icon}
            loading={loading}
          />
        ))}
      </div>

      <section className="dashboard-panel">
        <div className="mb-5">
          <h2 className="dashboard-panel__heading">Management</h2>
          <p className="dashboard-panel__description">
            Open an existing admin workflow.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {actions.map((action) => (
            <DashboardActionCard key={action.to} {...action} />
          ))}
        </div>
      </section>
    </section>
  );
};

export default AdminHome;
