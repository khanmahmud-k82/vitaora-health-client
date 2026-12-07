import {
  DashboardEmptyState,
  DashboardPageHeader,
} from "../../../components/shared/DashboardUI";

const PaymentUpdate = () => (
  <section className="space-y-6">
    <DashboardPageHeader
      eyebrow="Feature availability"
      title="Payment status"
      description="The current application does not provide a payment-processing workflow."
    />
    <DashboardEmptyState
      title="Payment status is recorded with appointments"
      description="Receptionists can update the paid/unpaid flag from an appointment record. This manual status does not process or verify a payment."
      actionTo="/dashboard/receptionist/appointments"
      actionLabel="Open appointments"
    />
  </section>
);

export default PaymentUpdate;
