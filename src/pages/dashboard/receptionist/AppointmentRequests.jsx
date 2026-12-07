import AppointmentManager from "../shared/AppointmentManager";

const AppointmentRequests = () => {
  return (
    <AppointmentManager
      title="Appointment Requests"
      subtitle="Review and respond to pending appointment requests. The paid/unpaid appointment field is a manual record only; it does not process or verify payment."
    />
  );
};

export default AppointmentRequests;