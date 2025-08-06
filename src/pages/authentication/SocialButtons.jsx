// import React from "react";
// import { FcGoogle } from "react-icons/fc";
// import { FaGithub } from "react-icons/fa";

// const SocialButtons = () => {
//   return (
//     <div className="flex flex-col gap-4">
//       <button className="flex items-center justify-center gap-3 border py-3 rounded-full bg-white shadow-md transition-transform transform hover:scale-105 hover:bg-gray-100 duration-300">
//         <FcGoogle size={24} />
//         <span className="text-sm font-medium text-gray-700">Continue with Google</span>
//       </button>

//       <button className="flex items-center justify-center gap-3 border py-3 rounded-full bg-white shadow-md transition-transform transform hover:scale-105 hover:bg-gray-100 duration-300">
//         <FaGithub size={24} className="text-black" />
//         <span className="text-sm font-medium text-gray-700">Continue with GitHub</span>
//       </button>
//     </div>
//   );
// };

// export default SocialButtons;

import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const socialOptions = [
  {
    icon: <FcGoogle size={22} />,
    label: "Google",
    hover: "hover:bg-gray-100",
    ring: "hover:ring-[#DB4437]",
  },
  {
    icon: <FaGithub size={20} className="text-black" />,
    label: "GitHub",
    hover: "hover:bg-gray-100",
    ring: "hover:ring-gray-700",
  },
  {
    icon: <FaLinkedin size={20} className="text-blue-700" />,
    label: "LinkedIn",
    hover: "hover:bg-blue-50",
    ring: "hover:ring-blue-600",
  },
];

const SocialButtons = () => {
  return (
    <div className="flex gap-4 justify-center">
      {socialOptions.map(({ icon, label, hover, ring }, idx) => (
        <button
          key={idx}
          title={label}
          className={`w-12 h-12 flex items-center justify-center rounded-full bg-white border shadow-md ${hover} ${ring} transition-all duration-300 focus:outline-none focus:ring-2`}
        >
          {icon}
        </button>
      ))}
    </div>
  );
};

export default SocialButtons;
