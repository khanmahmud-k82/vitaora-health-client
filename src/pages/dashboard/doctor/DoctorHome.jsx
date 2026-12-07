import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../../config/api.js";
import { Link } from "react-router-dom";
import { FaCalendarCheck, FaUserInjured, FaUserMd } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import {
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
  isDateOnOrAfter,
} from "../../../utils/dashboardDates";


const DoctorHome = () => {
  const { user, token } = useAuth();
  const [appointments, setAppointments] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const today = getLocalDateKey();

  useEffect(() => {
    let active = true;
    const request = token
      ? axios.get(`${API_URL}/doctor-appointments`, {
          headers: { authorization: `Bearer ${token}` },
        })
      : Promise.reject(new Error("Your session is unavailable."));

    request
      .then((response) => {
        if (!response.data.success || !Array.isArray(response.data.appointments)) {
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
            "Your confirmed appointment list could not be loaded. Check your connection and try again."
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

  const upcomingAppointments =
    appointments?.filter(
      (item) =>
        item.status === "confirmed" &&
        isDateOnOrAfter(item.appointmentDate, today)
    ) || [];

  const stats = [
    {
      label: "Confirmed appointments",
      value: appointments?.length ?? null,
      helper: "Appointments returned by your assigned queue",
      icon: <FaCalendarCheck />,
    },
    {
      label: "Confirmed today",
      value:
        appointments?.filter((item) => item.appointmentDate === today).length ??
        null,
      helper: "Scheduled for your local calendar day",
      icon: <FaUserInjured />,
    },
    {
      label: "Upcoming visits",
      value: appointments ? upcomingAppointments.length : null,
      helper: "Confirmed today or later",
      icon: <FaUserMd />,
    },
  ];

  return (
    <section className="space-y-6">
      <DashboardPageHeader
        eyebrow="Clinical workspace"
        title={`Welcome, Dr. ${user?.name || "Doctor"}`}
        description="Review confirmed appointments and open patient or prescription workflows from the appointment queue."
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
              Upcoming confirmed appointments
            </h2>
            <p className="dashboard-list-panel__description">
              Patient details and prescriptions remain available through each
              appointment.
            </p>
          </div>
          <Link
            to="/dashboard/doctor/my-appointments"
            className="dashboard-appointment-row__link"
          >
            View all appointments
          </Link>
        </div>

        {loading && !appointments ? (
          <DashboardLoadingState message="Loading your confirmed appointments..." />
        ) : error ? (
          <DashboardEmptyState
            title="Appointment data is unavailable"
            description="Use the retry control above to reload your appointment queue."
          />
        ) : upcomingAppointments.length === 0 ? (
          <DashboardEmptyState
            title="No upcoming confirmed appointments"
            description="Newly confirmed appointments will appear here."
            actionTo="/dashboard/doctor/my-appointments"
            actionLabel="Open appointment list"
          />
        ) : (
          <div aria-live="polite">
            {upcomingAppointments.slice(0, 5).map((appointment) => (
              <article
                className="dashboard-appointment-row"
                key={appointment._id}
              >
                <div className="dashboard-appointment-row__main">
                  <h3 className="dashboard-appointment-row__name">
                    {appointment.patientName}
                  </h3>
                  <p className="dashboard-appointment-row__meta">
                    {formatAppointmentDate(appointment.appointmentDate)} ·{" "}
                    {appointment.appointmentTime || "Time not provided"}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <DashboardStatusBadge status={appointment.status} />
                  <Link
                    to={`/dashboard/doctor/patient-details?appointmentId=${encodeURIComponent(appointment._id)}`}
                    className="dashboard-appointment-row__link"
                  >
                    Patient details
                  </Link>
                  <Link
                    to={`/dashboard/doctor/write-prescription?appointmentId=${encodeURIComponent(appointment._id)}`}
                    className="dashboard-appointment-row__link"
                  >
                    Prescription
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

    </section>
  );
};

export default DoctorHome;
