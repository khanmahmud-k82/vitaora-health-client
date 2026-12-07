import {
  DashboardEmptyState,
  DashboardPageHeader,
} from "../../../components/shared/DashboardUI";

const ManagePayments = () => (
  <section className="space-y-6">
    <DashboardPageHeader
      eyebrow="Feature availability"
      title="Payment management"
      description="There is no dedicated payment records or payment-processing API in this application."
    />
    <DashboardEmptyState
      title="Payment processing is not available"
      description="Appointment records expose a paid/unpaid status that can be reviewed or updated from appointment management. That status does not process or verify a payment."
      actionTo="/dashboard/admin/manage-appointments"
      actionLabel="Open appointment management"
    />
  </section>
);

export default ManagePayments;
