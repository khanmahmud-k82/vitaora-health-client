import {
  DashboardEmptyState,
  DashboardPageHeader,
} from "../../../components/shared/DashboardUI";

const PaymentHistory = () => (
  <section className="space-y-6">
    <DashboardPageHeader
      eyebrow="Feature availability"
      title="Payment history"
      description="A payment history is not available from the current patient APIs."
    />
    <DashboardEmptyState
      title="No payment history data is available"
      description="Your appointment list may show a paid/unpaid status, but the application does not provide payment history or payment processing."
      actionTo="/dashboard/patient/my-appointments"
      actionLabel="View my appointments"
    />
  </section>
);

export default PaymentHistory;
