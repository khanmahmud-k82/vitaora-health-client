import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../config/api.js";
import { Link } from "react-router-dom";
import {
  FaCalendarCheck,
  FaUserDoctor,
  FaHospital,
  FaStethoscope,
  FaArrowRight,
  FaCheck,
  FaArrowsRotate,
  FaUserShield,
  FaUsers,
  FaHospitalUser,
  FaBriefcaseMedical,
} from "react-icons/fa6";
import useAuth from "../../hooks/useAuth";
import SectionHeader from "../../components/common/SectionHeader";
import CardSkeleton from "../../components/common/CardSkeleton";
import DepartmentCard from "../../components/common/DepartmentCard";
import DoctorCard from "../../components/common/DoctorCard";

const Home = () => {
  const { user } = useAuth();

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loadingDepts, setLoadingDepts] = useState(true);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [deptError, setDeptError] = useState(null);
  const [doctorError, setDoctorError] = useState(null);


  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const [deptRes, docRes] = await Promise.allSettled([
          axios.get(`${API_URL}/active-departments`),
          axios.get(`${API_URL}/active-doctors`),
        ]);

        if (!isMounted) return;

        if (deptRes.status === "fulfilled" && deptRes.value.data?.success) {
          setDepartments(deptRes.value.data.departments || []);
          setDeptError(null);
        } else if (deptRes.status === "rejected") {
          setDeptError(deptRes.reason?.message || "Failed to load departments.");
        }

        if (docRes.status === "fulfilled" && docRes.value.data?.success) {
          setDoctors(docRes.value.data.doctors || []);
          setDoctorError(null);
        } else if (docRes.status === "rejected") {
          setDoctorError(docRes.reason?.message || "Failed to load doctors.");
        }
      } catch (err) {
        if (!isMounted) return;
        setDeptError(err?.message || "Failed to load departments.");
        setDoctorError(err?.message || "Failed to load doctors.");
      } finally {
        if (isMounted) {
          setLoadingDepts(false);
          setLoadingDoctors(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const retryDepartments = async () => {
    setLoadingDepts(true);
    setDeptError(null);
    try {
      const res = await axios.get(`${API_URL}/active-departments`);
      if (res.data?.success) {
        setDepartments(res.data.departments || []);
      } else {
        setDeptError("Failed to load departments.");
      }
    } catch (err) {
      setDeptError(err.message || "Failed to load departments.");
    } finally {
      setLoadingDepts(false);
    }
  };

  const retryDoctors = async () => {
    setLoadingDoctors(true);
    setDoctorError(null);
    try {
      const res = await axios.get(`${API_URL}/active-doctors`);
      if (res.data?.success) {
        setDoctors(res.data.doctors || []);
      } else {
        setDoctorError("Failed to load doctors.");
      }
    } catch (err) {
      setDoctorError(err.message || "Failed to load doctors.");
    } finally {
      setLoadingDoctors(false);
    }
  };

  const bookingRoute =
    user?.role === "patient"
      ? "/dashboard/patient/book-appointment"
      : "/login";

  return (
    <div className="space-y-20 md:space-y-28 pb-20">
      {/* ========================================================
          1. PREMIUM HEALTHCARE HERO SECTION
          ======================================================== */}
      <section className="relative overflow-hidden pt-6 pb-2 sm:pt-10 lg:pt-14">
        {/* Ambient atmospheric backdrop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[520px] bg-gradient-to-b from-teal-100/40 via-cyan-50/20 to-transparent dark:from-teal-950/25 dark:via-cyan-950/10 dark:to-transparent pointer-events-none -z-10 rounded-3xl blur-3xl" />

        <div className="w-[min(1240px,92%)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline, Subtitle, CTAs & Pillars */}
          <div className="lg:col-span-7 space-y-7">
            {/* Compassionate Pre-Title Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide bg-teal-50 text-teal-800 border border-teal-200/80 dark:bg-teal-950/70 dark:text-teal-300 dark:border-teal-800/80 shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400 animate-pulse" />
              <span>Compassionate Care • Modern Healthcare</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black text-slate-900 dark:text-slate-50 tracking-tight leading-[1.15]">
              Exceptional Medical Care,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 dark:from-teal-400 dark:via-teal-300 dark:to-cyan-400">
                Focused on Your Health
              </span>
            </h1>

            {/* Refined Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-xl">
              Connect with certified doctors across specialized clinical departments,
              schedule consultations with ease, and manage your family's healthcare
              records in one secure, patient-focused digital hospital portal.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <Link
                to={bookingRoute}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white font-extrabold text-sm shadow-lg shadow-teal-900/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
              >
                <FaCalendarCheck className="text-base" />
                <span>Book an Appointment</span>
              </Link>

              <Link
                to="/doctors"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl border border-slate-300/90 bg-white/90 hover:bg-slate-50 text-slate-800 font-extrabold text-sm transition-all duration-200 hover:border-teal-600 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:border-teal-400 dark:hover:text-teal-300 shadow-xs group"
              >
                <span>Find a Doctor</span>
                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Real Healthcare Pillars */}
            <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  <FaCheck className="text-[10px]" />
                </div>
                <span>Approved Specialists</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  <FaCheck className="text-[10px]" />
                </div>
                <span>Clinical Units</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  <FaCheck className="text-[10px]" />
                </div>
                <span>Digital Prescriptions</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  <FaCheck className="text-[10px]" />
                </div>
                <span>Role Security</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-End Healthcare Visual Composition */}
          <div className="lg:col-span-5 relative">
            {/* Ambient Background Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-teal-400/20 via-cyan-400/15 to-transparent blur-3xl -z-10 rounded-3xl" />

            {/* Main Visual Frame */}
            <div className="relative mx-auto max-w-[460px] lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 dark:border-slate-800 shadow-2xl shadow-teal-950/15 dark:shadow-black/60 aspect-[4/5] max-h-[500px] w-full bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=80"
                  alt="Doctor with patient in modern hospital clinic"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    if (e.currentTarget.nextSibling) {
                      e.currentTarget.nextSibling.style.display = "flex";
                    }
                  }}
                />

                {/* Offline / Network Fallback Artistic Silhouette */}
                <div
                  style={{ display: "none" }}
                  className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 text-white"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-4xl text-teal-200 mb-4 border border-white/15">
                    <FaUserDoctor />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">
                    Vitaora Health Clinical Excellence
                  </h3>
                  <p className="mt-2 text-xs text-teal-100/80 max-w-xs">
                    Certified Medical Practitioners & Comprehensive Clinical Care
                  </p>
                </div>

                {/* Bottom subtle gradient on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Caption Pill over Image */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white pointer-events-none">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
                      Vitaora Health Clinical Care
                    </p>
                    <p className="text-sm font-extrabold text-white">
                      Dedicated Specialist Network
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md text-white text-sm">
                    <FaStethoscope />
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 (Top-Left): Verified Specialists */}
              <div className="absolute -top-4 -left-3 sm:-left-6 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 sm:p-3.5 shadow-xl border border-white/60 dark:border-slate-700 flex items-center gap-3 animate-float-slow">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300 text-lg">
                  <FaUserDoctor />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-slate-100">
                    Verified Specialists
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Approved Hospital Doctors
                  </p>
                </div>
              </div>

              {/* Floating Badge 2 (Bottom-Right): Fast Online Booking */}
              <div className="absolute -bottom-5 -right-2 sm:-right-5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3.5 sm:p-4 shadow-xl border border-white/60 dark:border-slate-700 max-w-[230px] animate-float-delayed">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-400 text-sm">
                    <FaCalendarCheck />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 dark:text-slate-100">
                      Easy Scheduling
                    </p>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Choose Date & Time
                    </p>
                  </div>
                </div>
                <Link
                  to="/doctors"
                  className="mt-2 block text-center py-1.5 px-3 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-[11px] font-extrabold transition-colors dark:bg-teal-950/50 dark:hover:bg-teal-900/60 dark:text-teal-300"
                >
                  Browse Doctors →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. LIVE HOSPITAL DEPARTMENTS SECTION
          ======================================================== */}
      <section className="w-[min(1240px,92%)] mx-auto">
        <SectionHeader
          badge="Specialized Medicine"
          title="Clinical Departments"
          subtitle="Discover active medical departments offering certified consultations, diagnostic assessments, and dedicated clinical healthcare."
          actionText="View All Departments"
          actionTo="/departments"
        />

        {loadingDepts ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <CardSkeleton count={3} type="department" />
          </div>
        ) : deptError ? (
          <div className="rounded-3xl border border-red-200 bg-red-50/60 p-8 text-center max-w-xl mx-auto dark:border-red-900/50 dark:bg-red-950/20">
            <p className="text-sm font-bold text-red-700 dark:text-red-400 mb-3">
              {deptError}
            </p>
            <button
              onClick={retryDepartments}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700"
            >
              <FaArrowsRotate className="text-xs" />
              <span>Retry Loading</span>
            </button>
          </div>
        ) : departments.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center max-w-xl mx-auto dark:border-slate-800 dark:bg-slate-900/60">
            <FaHospital className="mx-auto text-3xl text-slate-400 dark:text-slate-500 mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
              No Active Departments Listed
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Active departments added by administrators will appear here.
            </p>
          </div>
        ) : (
          <div>
            {/* Adaptive Grid: Centers and balances whether 1, 2, or 3+ departments exist */}
            <div
              className={`grid gap-6 ${departments.length === 1
                ? "max-w-md mx-auto grid-cols-1"
                : departments.length === 2
                  ? "max-w-4xl mx-auto grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                }`}
            >
              {departments.slice(0, 6).map((department) => (
                <DepartmentCard key={department._id} department={department} />
              ))}
            </div>

            {/* Reassurance banner when department count is low */}
            {departments.length <= 2 && (
              <div className="mt-8 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 text-center max-w-2xl mx-auto dark:border-slate-800 dark:bg-slate-900/40">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Looking for another specialty? Our hospital continues to expand
                  active clinical units. Browse all departments or consult our
                  reception desk.
                </p>
                <Link
                  to="/departments"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-black text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300"
                >
                  <span>Explore All Departments</span>
                  <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ========================================================
          3. LIVE APPROVED DOCTORS SECTION
          ======================================================== */}
      <section className="w-[min(1240px,92%)] mx-auto">
        <SectionHeader
          badge="Medical Team"
          title="Our Approved Doctors"
          subtitle="Consult with qualified doctors across our medical departments with clear availability and transparent fees."
          actionText="View All Doctors"
          actionTo="/doctors"
        />

        {loadingDoctors ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <CardSkeleton count={4} type="doctor" />
          </div>
        ) : doctorError ? (
          <div className="rounded-3xl border border-red-200 bg-red-50/60 p-8 text-center max-w-xl mx-auto dark:border-red-900/50 dark:bg-red-950/20">
            <p className="text-sm font-bold text-red-700 dark:text-red-400 mb-3">
              {doctorError}
            </p>
            <button
              onClick={retryDoctors}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700"
            >
              <FaArrowsRotate className="text-xs" />
              <span>Retry Loading</span>
            </button>
          </div>
        ) : doctors.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center max-w-xl mx-auto dark:border-slate-800 dark:bg-slate-900/60">
            <FaUserDoctor className="mx-auto text-3xl text-slate-400 dark:text-slate-500 mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
              No Approved Doctors Available
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Once doctor profiles are approved by administrators, they will be displayed here.
            </p>
          </div>
        ) : (
          /* Adaptive Grid: Balances 1, 2, 3, or 4+ doctors symmetrically */
          <div
            className={`grid gap-6 ${doctors.length === 1
              ? "max-w-md mx-auto grid-cols-1"
              : doctors.length === 2
                ? "max-w-3xl mx-auto grid-cols-1 md:grid-cols-2"
                : doctors.length === 3
                  ? "max-w-5xl mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
              }`}
          >
            {doctors.slice(0, 4).map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} user={user} />
            ))}
          </div>
        )}
      </section>

      {/* ========================================================
          4. PATIENT JOURNEY SECTION (HOW IT WORKS)
          ======================================================== */}
      <section className="w-[min(1240px,92%)] mx-auto">
        <SectionHeader
          badge="Patient Workflow"
          title="How It Works"
          subtitle="A clear, four-step journey designed for seamless patient scheduling and consultation."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-xl font-black text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 mb-5">
              1
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              Browse Specialists
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Explore approved doctors across medical departments, check visiting
              fees, and review weekly availability schedules.
            </p>
          </div>

          <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-xl font-black text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 mb-5">
              2
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              Request Appointment
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Select your consultation date, preferred time slot, and reason for
              visit through your secure patient portal.
            </p>
          </div>

          <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-xl font-black text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 mb-5">
              3
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              Reception Desk Review
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              The receptionist verifies appointment slots, confirms booking
              requests, and coordinates in-hospital queue scheduling.
            </p>
          </div>

          <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-xl font-black text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 mb-5">
              4
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              Consultation & Records
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Attend your clinical consultation. Doctor prescriptions are saved
              digitally to your account for future reference.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. HOSPITAL MANAGEMENT ROLE MODULES
          ======================================================== */}
      <section className="w-[min(1240px,92%)] mx-auto">
        <SectionHeader
          badge="Role-Based Modules"
          title="Integrated Healthcare Workspaces"
          subtitle="Four dedicated portals designed specifically for patients, doctors, receptionists, and administrators."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Patient Card */}
          <div className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-teal-700/60">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-xl text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 mb-5">
              <FaUsers />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              Patient Portal
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
              Schedule appointments with approved doctors, track confirmation
              statuses, and view prescribed medications online.
            </p>
            <ul className="space-y-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Online appointment booking</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Prescription history access</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Payment record tracking</span>
              </li>
            </ul>
          </div>

          {/* Doctor Card */}
          <div className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-teal-700/60">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-xl text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 mb-5">
              <FaStethoscope />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              Doctor Workspace
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
              Review assigned patient appointments, inspect patient consultation
              reasons, and author official digital prescriptions.
            </p>
            <ul className="space-y-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Assigned appointment queue</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Patient details inspection</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Digital prescription writer</span>
              </li>
            </ul>
          </div>

          {/* Receptionist Card */}
          <div className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-teal-700/60">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-xl text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 mb-5">
              <FaHospitalUser />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              Receptionist Desk
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
              Register walk-in patients on-site, manage incoming booking
              requests, and update in-person payment records.
            </p>
            <ul className="space-y-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Walk-in patient registration</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Appointment confirmation desk</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Cash/In-person payment update</span>
              </li>
            </ul>
          </div>

          {/* Admin Card */}
          <div className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-teal-700/60">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-xl text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 mb-5">
              <FaUserShield />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              Admin Governance
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
              Complete administrative authority over hospital users, doctor
              credential approvals, clinical departments, and payments.
            </p>
            <ul className="space-y-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>User role & status management</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Doctor credential approval</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FaCheck className="text-teal-600 dark:text-teal-400 text-[10px]" />
                <span>Department creation & oversight</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. QUICK APPOINTMENT / CTA BANNER
          ======================================================== */}
      <section className="w-[min(1240px,92%)] mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-teal-800 via-teal-700 to-cyan-700 p-8 sm:p-12 text-white shadow-xl shadow-teal-950/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-white/15 text-teal-100 mb-2">
              <FaBriefcaseMedical className="text-xs" />
              <span>Certified Healthcare Platform</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Ready to Schedule Your Medical Consultation?
            </h2>
            <p className="text-sm text-teal-100/90 leading-relaxed">
              Join patients and medical professionals using Vitaora Health for
              organized appointments and accessible digital prescriptions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            {user ? (
              <Link
                to="/dashboard"
                className="w-full sm:w-auto text-center px-6 py-3.5 rounded-2xl bg-white text-teal-900 font-extrabold text-sm shadow-sm transition hover:bg-teal-50"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="w-full sm:w-auto text-center px-6 py-3.5 rounded-2xl bg-white text-teal-900 font-extrabold text-sm shadow-sm transition hover:bg-teal-50"
                >
                  Create Patient Account
                </Link>
                <Link
                  to="/doctors"
                  className="w-full sm:w-auto text-center px-6 py-3.5 rounded-2xl border border-white/40 text-white font-extrabold text-sm transition hover:bg-white/10"
                >
                  Browse Doctors
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
