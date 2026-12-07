import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBone,
  FaBrain,
  FaEye,
  FaHeartPulse,
  FaHospital,
  FaLungs,
  FaStethoscope,
  FaTooth,
} from "react-icons/fa6";

const getDepartmentVisual = (name = "") => {
  const departmentName = name.toLowerCase();

  if (departmentName.includes("cardio") || departmentName.includes("heart")) {
    return {
      icon: FaHeartPulse,
      iconClass: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
    };
  }
  if (departmentName.includes("neuro") || departmentName.includes("brain")) {
    return {
      icon: FaBrain,
      iconClass: "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300",
    };
  }
  if (departmentName.includes("ortho") || departmentName.includes("bone")) {
    return {
      icon: FaBone,
      iconClass: "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
    };
  }
  if (departmentName.includes("eye") || departmentName.includes("ophthalm")) {
    return {
      icon: FaEye,
      iconClass: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    };
  }
  if (departmentName.includes("dental") || departmentName.includes("tooth")) {
    return {
      icon: FaTooth,
      iconClass: "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
    };
  }
  if (
    departmentName.includes("pulmon") ||
    departmentName.includes("chest") ||
    departmentName.includes("lung")
  ) {
    return {
      icon: FaLungs,
      iconClass: "bg-cyan-50 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300",
    };
  }
  if (
    departmentName.includes("general") ||
    departmentName.includes("medicine")
  ) {
    return {
      icon: FaStethoscope,
      iconClass: "bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
    };
  }

  return {
    icon: FaHospital,
    iconClass: "bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
  };
};

const DepartmentCard = ({ department }) => {
  if (!department) return null;

  const { icon: DepartmentIcon, iconClass } = getDepartmentVisual(
    department.name
  );
  const name = department.name || "Department";

  return (
    <Link
      className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-700 dark:hover:shadow-black/25 dark:focus-visible:outline-teal-300 sm:p-6"
      to={`/doctors?department=${encodeURIComponent(name)}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div
          aria-hidden="true"
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-black/5 text-2xl transition duration-300 group-hover:scale-105 dark:border-white/10 ${iconClass}`}
        >
          <DepartmentIcon />
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          Department
        </span>
      </div>

      <h3 className="mt-5 text-xl font-black tracking-tight text-slate-950 transition-colors group-hover:text-teal-800 dark:text-white dark:group-hover:text-teal-300">
        {name}
      </h3>
      <p className="mt-2 min-h-[3.25rem] flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {department.description || "Department information has not been added."}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
        <span className="text-sm font-bold text-teal-800 dark:text-teal-300">
          View doctors
        </span>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-sm text-slate-700 transition group-hover:translate-x-1 group-hover:border-teal-800 group-hover:bg-teal-800 group-hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:group-hover:border-teal-500 dark:group-hover:bg-teal-600"
        >
          <FaArrowRight />
        </span>
      </div>
    </Link>
  );
};

export default DepartmentCard;
