export const getLocalDateKey = (date = new Date()) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

export const isDateOnOrAfter = (dateValue, referenceDate = getLocalDateKey()) =>
  typeof dateValue === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(dateValue) &&
  dateValue >= referenceDate;

export const getWeekdayForDate = (dateValue) => {
  if (typeof dateValue !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return "";
  }

  const [year, month, day] = dateValue.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
  });
};

export const formatAppointmentDate = (dateValue) => {
  if (typeof dateValue !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return dateValue || "Date not provided";
  }

  const [year, month, day] = dateValue.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const doctorHasAvailability = (doctor) =>
  Array.isArray(doctor?.availableDays) &&
  doctor.availableDays.some(
    (day) => typeof day === "string" && day.trim().length > 0
  ) &&
  typeof doctor.availableTime === "string" &&
  doctor.availableTime.trim().length > 0;

export const doctorAvailableOnDate = (doctor, dateValue) => {
  const weekday = getWeekdayForDate(dateValue);
  return (
    Boolean(weekday) &&
    Array.isArray(doctor?.availableDays) &&
    doctor.availableDays.some(
      (day) =>
        typeof day === "string" &&
        day.trim().toLowerCase() === weekday.toLowerCase()
    )
  );
};
