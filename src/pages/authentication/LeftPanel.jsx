// import React from "react";
// import logoImg from "../../assets/images/logo.png";

// const LeftPanel = () => {
//   return (
//     <div className="flex flex-col items-center justify-center text-center p-10 w-full">
//       <img
//         src={logoImg}
//         alt="Login"
//         className="mb-6 w-4/5 h-auto max-h-[300px] rounded-xl bg-white shadow-lg object-contain"
//       />
//       <h2 className="text-3xl font-bold">Charging Made Easy With - POWERLOGIX</h2>
//       <p className="mt-4 text-lg">
//         We’re on hand to support you throughout your Electric Vehicle Charging journey, providing you with unbiased advice.
//       </p>
//     </div>
//   );
// };

// export default LeftPanel;
// import React from "react";
// import logoImg from "../../assets/images/logo.png";

// const LeftPanel = () => {
//   return (
//     <div className="flex flex-col items-center justify-center text-center w-full h-full px-10 py-16 bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c643c] text-white shadow-inner">
//       <div className="w-full max-w-md space-y-8">
//         {/* Glowing Logo */}
//         <div className="relative">
//           <img
//             src={logoImg}
//             alt="POWERLOGIX"
//             className="w-4/5 mx-auto max-h-[260px] object-contain rounded-xl shadow-2xl border border-white/10 backdrop-blur-md"
//           />
//           <div className="absolute inset-0 blur-xl rounded-xl bg-green-400/20" />
//         </div>

//         {/* Premium Heading */}
//         <h2 className="text-4xl font-bold leading-tight tracking-wide text-green-100 drop-shadow-sm">
//           Power Your Drive with <br />
//           <span className="t-1">POWERLOGIX</span>
//         </h2>

//         {/* Sub Text */}
//         <p className="text-lg text-gray-300 leading-relaxed font-light">
//           Seamless, smart & sustainable EV charging at your fingertips — backed by trusted technology and design.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LeftPanel;

import React from "react";
import logoImg from "../../assets/images/logo.png";

const LeftPanel = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full h-full px-12 py-20 bg-gradient-to-br from-white via-[#d6f5e2] to-[#0db63a] text-green-900 shadow-inner">
      <div className="w-full max-w-md space-y-10">
        {/* Glowing Logo with stronger white-green glow */}
        <div className="relative inline-block">
          <img
            src={logoImg}
            alt="POWERLOGIX"
            className="w-4/5 mx-auto max-h-[280px] object-contain rounded-3xl shadow-[0_0_30px_rgba(72,187,120,0.7)] border-2 border-green-300 backdrop-blur-sm bg-white/30"
          />
          <div className="absolute inset-0 rounded-3xl filter blur-3xl bg-gradient-to-tr from-green-300 via-green-400 to-green-200 opacity-60 -z-10" />
        </div>

        {/* Premium Heading with white-green mix and subtle gradient text */}
        <h2 className="text-5xl font-extrabold leading-tight tracking-tight bg-gradient-to-r from-green-700 via-green-900 to-green-700 bg-clip-text text-transparent drop-shadow-md">
          Power Your Drive with <br />
          <span className="text-green-800">POWERLOGIX</span>
        </h2>

        {/* Sub Text with crisp green shades */}
        <p className="text-xl text-green-900 font-light max-w-md mx-auto leading-relaxed drop-shadow-sm">
          Seamless, smart & sustainable EV charging at your fingertips — backed by trusted technology and elegant design.
        </p>
      </div>
    </div>
  );
};

export default LeftPanel;
