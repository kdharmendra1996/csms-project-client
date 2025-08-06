import React from "react";
import { motion } from "framer-motion";
import SignupForm from "./SignupForm";
import LeftPanel from "./LeftPanel";


const Signup = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen w-full">
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="hidden md:flex w-full md:w-1/2 green-bg text-white"
      >
        <LeftPanel />
      </motion.div>

      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full md:w-1/2 flex items-center justify-center bg-white p-6 sm:p-10"
      >
        <SignupForm />
      </motion.div>
    </div>
  );
};

export default Signup;
