import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../../config/api.js";
import { Link } from "react-router-dom";
import {
  FaCalendarCheck,
  FaListUl,
  FaUserPlus,
} from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import {
  DashboardActionCard,
  DashboardEmptyState,
  DashboardLoadError,
  DashboardLoadingState,
  DashboardPageHeader,
  DashboardStatCard,
  DashboardStatusBadge,
} from "../../../components/shared/DashboardUI";
import {
  formatAppointmentDate,
  getLocalDateKey,
} from "../../../utils/dashboardDates";


const ReceptionistHome = () => {
  const { user, token } = useAuth();
  const [appointments, setAppointments] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const today = getLocalDateKey();

  useEffect(() => {
    let active = true;
    const request = token
      ? axios.get(`${API_URL}/manage-appointments`, {
          headers: { authorization: `Bearer ${token}` },
        })
      : Promise.reject(new Error("Your session is unavailable."));

    request
      .then((response) => {
        if (
          !response.data.success ||
          !Array.isArray(response.data.appointments)
        ) {
          throw new Error("The server returned an unexpected dashboard response.");
        }
        if (active) {
          setAppointments(response.data.appointments);
          setError("");
        }
      })
      .catch(() => {
        if (active) {
          setAppointments(null);
          setError(
            "The appointment queue could not be loaded. Check your connection and try again."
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
    setAppointments(null);
    setError("");
    setReloadKey((key) => key + 1);
  };

  const pendingAppointments =
    appointments?.filter((item) => item.status === "pending") || [];
  const todayAppointments =
    appointments?.filter(
      (item) =>
        item.appointmentDate === today &&
        ["pending", "confirmed"].includes(item.status)
    ) || [];

  const stats = [
    {
      label: "Appointment requests",
      value: appointments ? pendingAppointments.length : null,
      helper: "Awaiting confirmation or rejection",
      icon: <FaCalendarCheck />,
    },
    {
      label: "Appointments today",
      value: appointments ? todayAppointments.length : null,
      helper: "Pending or confirmed for your local day",
      icon: <FaListUl />,
    },
    {
      label: "All appointments",
      value: appointments?.length ?? null,
      helper: "Records in the receptionist queue",
      icon: <FaCalendarCheck />,
    },
  ];

  return (
    <section className="space-y-6">
      <DashboardPageHeader
        eyebrow="Front desk"
        title={`Welcome, ${user?.name || "Receptionist"}`}
        description="Keep the appointment queue moving and register walk-in patients using the existing receptionist workflows."
      />

      {error && <DashboardLoadError message={error} onRetry={retry} />}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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

      <section className="dashboard-list-panel">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="dashboard-list-panel__heading">
              Pending appointment requests
            </h2>
            <p className="dashboard-list-panel__description">
              Review requests in the protected appointment management workflow.
            </p>
          </div>
          <Link
            to="/dashboard/receptionist/appointment-requests"
            className="dashboard-appointment-row__link"
          >
            Review requests
          </Link>
        </div>

        {loading && !appointments ? (
          <DashboardLoadingState message="Loading the appointment queue..." />
        ) : error ? (
          <DashboardEmptyState
            title="Appointment queue is unavailable"
            description="Use the retry control above to reload the receptionist queue."
          />
        ) : pendingAppointments.length === 0 ? (
          <DashboardEmptyState
            title="No pending appointment requests"
            description="New requests will appear here when they are submitted."
            actionTo="/dashboard/receptionist/appointments"
            actionLabel="Open appointments"
          />
        ) : (
          <div aria-live="polite">
            {pendingAppointments.slice(0, 5).map((appointment) => (
              <article
                className="dashboard-appointment-row"
                key={appointment._id}
              >
                <div className="dashboard-appointment-row__main">
                  <h3 className="dashboard-appointment-row__name">
                    {appointment.patientName}
                  </h3>
                  <p className="dashboard-appointment-row__meta">
                    Dr. {appointment.doctorName} ·{" "}
                    {formatAppointmentDate(appointment.appointmentDate)} ·{" "}
                    {appointment.appointmentTime || "Time not provided"}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <DashboardStatusBadge status={appointment.status} />
                  <Link
                    to="/dashboard/receptionist/appointment-requests"
                    className="dashboard-appointment-row__link"
                  >
                    Review
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardActionCard
          to="/dashboard/receptionist/register-patient"
          title="Register a walk-in patient"
          description="Open the patient registration form."
          icon={<FaUserPlus />}
        />
        <DashboardActionCard
          to="/dashboard/receptionist/appointment-requests"
          title="Review requests"
          description="Confirm or reject appointment requests."
          icon={<FaCalendarCheck />}
        />
        <DashboardActionCard
          to="/dashboard/receptionist/appointments"
          title="Appointments"
          description="Search and review appointment records."
          icon={<FaListUl />}
        />
      </section>
    </section>
  );
};

export default ReceptionistHome;
