import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCalendarCheck,
  FaClock,
  FaLock,
  FaMoneyBillWave,
  FaUserDoctor,
} from "react-icons/fa6";

const DoctorPortrait = ({ doctor }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const image = typeof doctor.image === "string" ? doctor.image.trim() : "";

  if (image && !imageFailed) {
    return (
      <img
        alt={`Dr. ${doctor.name}`}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        onError={() => setImageFailed(true)}
        src={image}
      />
    );
  }

  return (
    <div
      aria-label="Doctor portrait not provided"
      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-cyan-50 to-slate-200 text-teal-800 dark:from-slate-800 dark:via-teal-950 dark:to-slate-900 dark:text-teal-200"
      role="img"
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/80 bg-white/80 text-4xl shadow-lg shadow-slate-900/10 dark:border-slate-600 dark:bg-slate-800">
        <FaUserDoctor aria-hidden="true" />
      </span>
      <span className="mt-3 text-xs font-bold tracking-wide text-teal-900/75 dark:text-teal-100/80">
        Portrait not provided
      </span>
    </div>
  );
};

const DoctorCard = ({ doctor, user }) => {
  if (!doctor) return null;

  const fee = Number(doctor.fee);
  const hasFee = Number.isFinite(fee) && fee > 0;
  const availableDays =
    Array.isArray(doctor.availableDays) && doctor.availableDays.length > 0;
  const availableTime =
    typeof doctor.availableTime === "string" && doctor.availableTime.trim();

  const bookingAction = !user ? (
    <Link
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
      to="/login"
    >
      <FaLock aria-hidden="true" />
      Sign in to book
    </Link>
  ) : user.role === "patient" ? (
    <Link
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
      to={`/dashboard/patient/book-appointment?doctorId=${doctor._id}`}
    >
      <FaCalendarCheck aria-hidden="true" />
      Request appointment
    </Link>
  ) : (
    <p className="rounded-xl bg-slate-100 px-4 py-3 text-center text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
      Appointment requests are available to patient accounts.
    </p>
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-700 dark:hover:shadow-black/25">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <DoctorPortrait doctor={doctor} />
        <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-slate-950/65 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
          Doctor
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="min-w-0">
          <h3 className="truncate text-xl font-black tracking-tight text-slate-950 dark:text-white">
            Dr. {doctor.name}
          </h3>
          <p className="mt-1 min-h-5 text-sm font-medium text-slate-600 dark:text-slate-300">
            {doctor.specialization || "Specialty not listed"}
          </p>
          {doctor.department && (
            <p className="mt-3 inline-flex max-w-full items-center rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-900 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
              <span className="truncate">{doctor.department}</span>
            </p>
          )}
        </div>

        <dl className="mt-5 grid gap-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between gap-3 text-sm">
            <dt className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <FaMoneyBillWave aria-hidden="true" className="text-teal-700 dark:text-teal-300" />
              Consultation fee
            </dt>
            <dd className="text-right font-extrabold text-slate-900 dark:text-slate-100">
              {hasFee ? `৳${doctor.fee}` : "Not listed"}
            </dd>
          </div>
          {availableDays && (
            <div className="flex items-start justify-between gap-3 text-sm">
              <dt className="inline-flex shrink-0 items-center gap-2 text-slate-600 dark:text-slate-300">
                <FaCalendarCheck aria-hidden="true" className="text-teal-700 dark:text-teal-300" />
                Days
              </dt>
              <dd className="text-right font-semibold text-slate-800 dark:text-slate-200">
                {doctor.availableDays.join(", ")}
              </dd>
            </div>
          )}
          {availableTime && (
            <div className="flex items-start justify-between gap-3 text-sm">
              <dt className="inline-flex shrink-0 items-center gap-2 text-slate-600 dark:text-slate-300">
                <FaClock aria-hidden="true" className="text-teal-700 dark:text-teal-300" />
                Hours
              </dt>
              <dd className="text-right font-semibold text-slate-800 dark:text-slate-200">
                {doctor.availableTime}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-auto pt-5">{bookingAction}</div>
      </div>
    </article>
  );
};

export default DoctorCard;
