import { motion } from "framer-motion";
import { useContext } from "react";
import { DarkModeContext } from "../../theme/DarkModeContext";
import { Link } from "react-router-dom";
import CountUp from "react-countup";

function MiniStatisticsCard({ title, count, icon, url }) {
  const { darkMode } = useContext(DarkModeContext);

  const baseStyles = darkMode
    ? "bg-gradient-to-br from-slate-800 to-slate-900 text-white border border-slate-700"
    : "bg-white text-gray-900 border border-gray-200 shadow-lg";

  const iconWrapperClass = darkMode
    ? "bg-gradient-to-tr from-purple-700 to-blue-700 text-white"
    : "bg-gradient-to-br from-green-100 to-blue-100 text-green-700";

  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-3xl px-6 py-5 w-full cursor-pointer transition-all duration-300 backdrop-blur-md ${baseStyles}`}
      aria-label={`View more about ${title}`}
    >
      {/* Accent glow effect top-left */}
      <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-tr from-green-400 to-blue-500 opacity-20 blur-2xl rounded-full z-0" />

      {/* Accent ring edge */}
      <div className="absolute top-0 left-0 w-full h-full border-t border-l border-white/10 rounded-3xl pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10 flex items-center gap-4">
        <motion.div
          whileHover={{ rotate: 6 }}
          transition={{ type: "spring", stiffness: 200 }}
          className={`p-3 rounded-xl text-2xl shadow-md ${iconWrapperClass}`}
        >
          {icon.component}
        </motion.div>

        <div>
          <p className={`text-sm font-semibold tracking-wide ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            {title}
          </p>
          <p className="text-2xl font-extrabold leading-tight tracking-tight">
            <CountUp
              end={parseFloat(String(count).replace(/[^0-9.]/g, ''))}
              duration={1.2}
              separator=","
              decimals={String(count).includes(".") ? 1 : 0}
              preserveValue
            />
            {String(count).match(/[^\d.,]+$/)?.[0] || ""}
          </p>
        </div>
      </div>

      {/* Bottom glow pulse */}
      <motion.div
        className="absolute -bottom-6 -right-6 w-28 h-28 bg-gradient-to-tr from-purple-500 to-blue-400 rounded-full opacity-20 blur-2xl z-0"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
    </motion.div>
  );

  return url ? <Link to={`/dashboard${url}`}>{content}</Link> : content;
}

export default MiniStatisticsCard;
