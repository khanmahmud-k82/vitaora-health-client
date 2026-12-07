import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { API_URL } from "../../config/api.js";
import { Link, useSearchParams } from "react-router-dom";
import { FaArrowRight, FaStethoscope } from "react-icons/fa6";
import DoctorCard from "../../components/common/DoctorCard";
import useAuth from "../../hooks/useAuth";

const requestDoctorDirectory = async (apiUrl) => {
  const [doctorsRes, departmentsRes] = await Promise.all([
    axios.get(`${apiUrl}/active-doctors`),
    axios.get(`${apiUrl}/active-departments`),
  ]);

  if (
    !doctorsRes.data?.success ||
    !Array.isArray(doctorsRes.data.doctors) ||
    !departmentsRes.data?.success ||
    !Array.isArray(departmentsRes.data.departments)
  ) {
    throw new Error("The directory returned an unexpected response.");
  }

  return {
    doctors: doctorsRes.data.doctors,
    departments: departmentsRes.data.departments,
  };
};

const Doctors = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedDepartmentFromUrl = searchParams.get("department") || "all";

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [searchText, setSearchText] = useState("");
  const departmentFilter = selectedDepartmentFromUrl;

  useEffect(() => {
    let active = true;

    requestDoctorDirectory(API_URL)
      .then(({ doctors: loadedDoctors, departments: loadedDepartments }) => {
        if (!active) return;
        setDoctors(loadedDoctors);
        setDepartments(loadedDepartments);
      })
      .catch(() => {
        if (active) {
          setLoadError(
            "We couldn't load the doctor directory. Check your connection and try again."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateDepartmentFilter = (value) => {
    const nextSearchParams = new URLSearchParams(searchParams);
    if (value === "all") {
      nextSearchParams.delete("department");
    } else {
      nextSearchParams.set("department", value);
    }
    setSearchParams(nextSearchParams, { replace: true });
  };

  const retryDirectory = () => {
    setLoading(true);
    setLoadError("");
    requestDoctorDirectory(API_URL)
      .then(({ doctors: loadedDoctors, departments: loadedDepartments }) => {
        setDoctors(loadedDoctors);
        setDepartments(loadedDepartments);
      })
      .catch(() => {
        setLoadError(
          "We couldn't load the doctor directory. Check your connection and try again."
        );
      })
      .finally(() => setLoading(false));
  };

  const filteredDoctors = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    const selectedDepartment = departmentFilter.trim().toLowerCase();

    return doctors.filter((doctor) => {
      const matchesSearch =
        !query ||
        [doctor.name, doctor.department, doctor.specialization].some((value) =>
          value?.toLowerCase().includes(query)
        );
      const matchesDepartment =
        selectedDepartment === "all" ||
        doctor.department?.trim().toLowerCase() === selectedDepartment;

      return matchesSearch && matchesDepartment;
    });
  }, [doctors, searchText, departmentFilter]);

  const hasFilters = Boolean(searchText.trim()) || departmentFilter !== "all";

  return (
    <div className="mx-auto w-[min(1240px,92%)] py-8 sm:py-12">
      <section className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-[#123f4a] to-teal-800 px-6 py-9 text-white shadow-2xl shadow-teal-950/15 sm:px-10 sm:py-12 lg:px-14">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10 bg-teal-300/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-[28%] -z-10 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl"
        />

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(240px,0.7fr)]">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-teal-100">
              <FaStethoscope aria-hidden="true" />
              Vitaora care directory
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Meet the doctors behind your care.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
              Browse approved doctors by name, specialty, or department. Review
              the availability listed by the hospital before requesting an
              appointment.
            </p>
            <Link
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"
              to="/departments"
            >
              Explore departments
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </Link>
          </div>

          <div
            aria-hidden="true"
            className="relative hidden min-h-56 items-center justify-center lg:flex"
          >
            <div className="absolute h-56 w-56 rounded-full border border-white/10" />
            <div className="absolute h-40 w-40 rounded-full border border-white/15" />
            <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 text-5xl text-teal-100 shadow-2xl shadow-slate-950/25 backdrop-blur">
              <FaStethoscope />
            </div>
            <span className="absolute right-4 top-8 rounded-full border border-white/15 bg-slate-950/25 px-3 py-1.5 text-xs font-bold text-teal-50">
              Find a specialist
            </span>
          </div>
        </div>
      </section>

      <section aria-label="Search and filter doctors" className="mt-8">
        <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
          <div>
            <label
              className="mb-2 block text-sm font-bold text-slate-800 dark:text-slate-100"
              htmlFor="doctor-search"
            >
              Search doctors
            </label>
            <input
              autoComplete="off"
              className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-teal-400 dark:focus:ring-teal-400/15"
              id="doctor-search"
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Name, specialty, or department"
              type="search"
              value={searchText}
            />
          </div>
          <div>
            <label
              className="mb-2 block text-sm font-bold text-slate-800 dark:text-slate-100"
              htmlFor="doctor-department"
            >
              Department
            </label>
            <select
              className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-900 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-600/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-teal-400 dark:focus:ring-teal-400/15"
              id="doctor-department"
              onChange={(event) => updateDepartmentFilter(event.target.value)}
              value={departmentFilter}
            >
              <option value="all">All departments</option>
              {departments.map((department) => (
                <option key={department._id} value={department.name}>
                  {department.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="mt-9" aria-labelledby="doctor-results-title">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-300">
              Care professionals
            </p>
            <h2
              className="mt-1 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl"
              id="doctor-results-title"
            >
              Find your doctor
            </h2>
          </div>
          {!loading && !loadError && (
            <p
              aria-live="polite"
              className="text-sm font-semibold text-slate-600 dark:text-slate-300"
            >
              Showing {filteredDoctors.length} of {doctors.length} doctors
            </p>
          )}
        </div>

        {loading ? (
          <div
            aria-live="polite"
            className="rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            role="status"
          >
            Loading the doctor directory…
          </div>
        ) : loadError ? (
          <div
            className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-10 text-center dark:border-rose-900/70 dark:bg-rose-950/30"
            role="alert"
          >
            <h3 className="text-lg font-extrabold text-rose-900 dark:text-rose-100">
              Doctor directory unavailable
            </h3>
            <p className="mt-2 text-sm text-rose-800 dark:text-rose-200">
              {loadError}
            </p>
            <button
              className="mt-5 min-h-11 rounded-xl bg-teal-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
              onClick={retryDirectory}
              type="button"
            >
              Try again
            </button>
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {doctors.length === 0
                ? "No approved doctors are listed yet"
                : "No doctors match these filters"}
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">
              {doctors.length === 0
                ? "Approved doctor profiles will appear here when the hospital adds them."
                : "Try another name or department, or clear your search to see the full directory."}
            </p>
            {hasFilters && (
              <button
                className="mt-5 min-h-11 rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-teal-700 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:border-slate-600 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
                onClick={() => {
                  setSearchText("");
                  updateDepartmentFilter("all");
                }}
                type="button"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <DoctorCard doctor={doctor} key={doctor._id} user={user} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Doctors;
