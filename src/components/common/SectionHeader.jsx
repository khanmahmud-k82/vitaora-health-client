import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

const SectionHeader = ({
  badge,
  title,
  subtitle,
  actionText,
  actionTo,
  align = "center",
  className = "",
}) => {
  const isCentered = align === "center";

  return (
    <div
      className={`mb-10 md:mb-12 ${
        isCentered ? "text-center max-w-3xl mx-auto" : "max-w-3xl"
      } ${className}`}
    >
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-teal-50 text-teal-700 border border-teal-200/60 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800/60 mb-3.5">
          {badge}
        </span>
      )}

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight leading-tight mb-3">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {subtitle}
        </p>
      )}

      {actionText && actionTo && (
        <div className={`mt-4 ${isCentered ? "flex justify-center" : ""}`}>
          <Link
            to={actionTo}
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 transition-colors"
          >
            <span>{actionText}</span>
            <FaArrowRight className="text-xs transition-transform hover:translate-x-1" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default SectionHeader;
