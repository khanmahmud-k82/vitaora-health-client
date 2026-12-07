import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../../config/api.js";
import { Link } from "react-router-dom";
import {
  FaCalendarCheck,
  FaFilePrescription,
  FaUserClock,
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
  isDateOnOrAfter,
} from "../../../utils/dashboardDates";


const PatientHome = () => {
  const { user, token } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const today = getLocalDateKey();

  useEffect(() => {
    let active = true;
    const request = token
      ? Promise.all([
          axios.get(`${API_URL}/my-appointments`, {
            headers: { authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/my-prescriptions`, {
            headers: { authorization: `Bearer ${token}` },
          }),
        ])
      : Promise.reject(new Error("Your session is unavailable."));

    request
      .then(([appointmentsResponse, prescriptionsResponse]) => {
        const appointments = appointmentsResponse.data.appointments;
        const prescriptions = prescriptionsResponse.data.prescriptions;

        if (
          !appointmentsResponse.data.success ||
          !prescriptionsResponse.data.success ||
          !Array.isArray(appointments) ||
          !Array.isArray(prescriptions)
        ) {
          throw new Error("The server returned an unexpected dashboard response.");
        }
        if (active) {
          setDashboardData({ appointments, prescriptions });
          setError("");
        }
      })
      .catch(() => {
        if (active) {
          setDashboardData(null);
          setError(
            "Your appointments and prescriptions could not be loaded. Check your connection and try again."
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

  const upcomingAppointments =
    dashboardData?.appointments
      .filter(
        (item) =>
          ["pending", "confirmed"].includes(item.status) &&
          isDateOnOrAfter(item.appointmentDate, today)
      )
      .sort((left, right) =>
        `${left.appointmentDate} ${left.appointmentTime}`.localeCompare(
          `${right.appointmentDate} ${right.appointmentTime}`
        )
      ) || [];

  const stats = [
    {
      label: "Upcoming visits",
      value: dashboardData ? upcomingAppointments.length : null,
      helper: "Pending or confirmed appointments",
      icon: <FaCalendarCheck />,
    },
    {
      label: "Pending requests",
      value:
        dashboardData?.appointments.filter((item) => item.status === "pending")
          .length ?? null,
      helper: "Waiting for a booking decision",
      icon: <FaUserClock />,
    },
    {
      label: "Appointment history",
      value: dashboardData?.appointments.length ?? null,
      helper: "All appointments returned for your account",
      icon: <FaCalendarCheck />,
    },
    {
      label: "Prescriptions",
      value: dashboardData?.prescriptions.length ?? null,
      helper: "Available in your prescription list",
      icon: <FaFilePrescription />,
    },
  ];

  return (
    <section className="space-y-6">
      <DashboardPageHeader
        eyebrow="Your care"
        title={`Welcome, ${user?.name || "Patient"}`}
        description="Keep track of your appointments and prescriptions, or start a new appointment request."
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

      <section className="dashboard-list-panel">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="dashboard-list-panel__heading">
              Upcoming appointments
            </h2>
            <p className="dashboard-list-panel__description">
              Appointment information from your account.
            </p>
          </div>
          <Link
            to="/dashboard/patient/my-appointments"
            className="dashboard-appointment-row__link"
          >
            View appointment history
          </Link>
        </div>

        {loading && !dashboardData ? (
          <DashboardLoadingState message="Loading your appointments..." />
        ) : error ? (
          <DashboardEmptyState
            title="Appointment data is unavailable"
            description="Use the retry control above to reload your account data."
          />
        ) : upcomingAppointments.length === 0 ? (
          <DashboardEmptyState
            title="No upcoming appointments"
            description="Your upcoming appointment requests will appear here."
            actionTo="/dashboard/patient/book-appointment"
            actionLabel="Book an appointment"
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
                    {appointment.doctorName || "Doctor"}
                  </h3>
                  <p className="dashboard-appointment-row__meta">
                    {appointment.department
                      ? `${appointment.department} · `
                      : ""}
                    {formatAppointmentDate(appointment.appointmentDate)} ·{" "}
                    {appointment.appointmentTime || "Time not provided"}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <DashboardStatusBadge status={appointment.status} />
                  <Link
                    to="/dashboard/patient/my-appointments"
                    className="dashboard-appointment-row__link"
                  >
                    Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardActionCard
          to="/dashboard/patient/book-appointment"
          title="Book an appointment"
          description="Choose an available doctor and request a visit."
          icon={<FaCalendarCheck />}
        />
        <DashboardActionCard
          to="/dashboard/patient/my-appointments"
          title="My appointments"
          description="Review appointment statuses and history."
          icon={<FaUserClock />}
        />
        <DashboardActionCard
          to="/dashboard/patient/my-prescriptions"
          title="My prescriptions"
          description="View prescriptions available to your account."
          icon={<FaFilePrescription />}
        />
      </section>
    </section>
  );
};

export default PatientHome;
