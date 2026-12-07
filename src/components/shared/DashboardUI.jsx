import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export const DashboardPageHeader = ({
  eyebrow,
  title,
  description,
  actions,
}) => (
  <header className="dashboard-page-header">
    <div>
      <p className="dashboard-page-header__eyebrow">{eyebrow}</p>
      <h1 className="dashboard-page-header__title">{title}</h1>
      <p className="dashboard-page-header__description">{description}</p>
    </div>
    {actions}
  </header>
);

export const DashboardStatCard = ({
  label,
  value,
  helper,
  icon,
  loading = false,
}) => (
  <article className="dashboard-stat-card">
    <div className="dashboard-stat-card__top">
      <p className="dashboard-stat-card__label">{label}</p>
      <span className="dashboard-stat-card__icon" aria-hidden="true">
        {icon}
      </span>
    </div>
    <p className="dashboard-stat-card__value" aria-live="polite">
      {loading ? "Loading" : value ?? "Unavailable"}
    </p>
    <p className="dashboard-stat-card__helper">{helper}</p>
  </article>
);

export const DashboardActionCard = ({
  to,
  title,
  description,
  icon,
}) => (
  <Link to={to} className="dashboard-action-card">
    <span className="dashboard-action-card__icon" aria-hidden="true">
      {icon}
    </span>
    <span className="dashboard-action-card__content">
      <span className="dashboard-action-card__title">{title}</span>
      <span className="dashboard-action-card__description">{description}</span>
    </span>
    <FaArrowRight
      className="dashboard-action-card__arrow"
      aria-hidden="true"
    />
  </Link>
);

const appointmentStatusStyles = {
  pending: "is-pending",
  confirmed: "is-confirmed",
  completed: "is-completed",
  rejected: "is-rejected",
  cancelled: "is-neutral",
  paid: "is-confirmed",
  unpaid: "is-pending",
};

const appointmentStatusLabels = {
  pending: "Pending",
  confirmed: "Confirmed",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
  paid: "Paid",
  unpaid: "Unpaid",
};

export const DashboardStatusBadge = ({ status }) => {
  const normalizedStatus =
    typeof status === "string" ? status.toLowerCase() : "";
  const label =
    appointmentStatusLabels[normalizedStatus] ||
    (normalizedStatus
      ? normalizedStatus.charAt(0).toUpperCase() + normalizedStatus.slice(1)
      : "Unknown");

  return (
    <span
      className={`dashboard-status-badge ${
        appointmentStatusStyles[normalizedStatus] || "is-neutral"
      }`}
    >
      {label}
    </span>
  );
};

export const DashboardLoadError = ({ message, onRetry }) => (
  <div className="dashboard-load-error" role="alert">
    <div>
      <h2>Dashboard data is unavailable</h2>
      <p>{message}</p>
    </div>
    <button type="button" onClick={onRetry}>
      Try again
    </button>
  </div>
);

export const DashboardEmptyState = ({
  title,
  description,
  actionTo,
  actionLabel,
}) => (
  <div className="dashboard-empty-state">
    <h3>{title}</h3>
    <p>{description}</p>
    {actionTo && actionLabel && (
      <Link to={actionTo} className="dashboard-empty-state__action">
        {actionLabel}
      </Link>
    )}
  </div>
);

export const DashboardLoadingState = ({ message }) => (
  <div className="dashboard-loading-state" role="status" aria-live="polite">
    {message}
  </div>
);
