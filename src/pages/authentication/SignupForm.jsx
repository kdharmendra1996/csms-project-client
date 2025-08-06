import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import SocialButtons from "./SocialButtons";
import { signup } from "../../hooks/authSlice";
import {
  isNumber,
  isLowercaseChar,
  isUppercaseChar,
  isSpecialChar,
  minLength,
  strengthIndicator,
  strengthColor
} from "../../utils/validation/passwordUtils";

const SignupForm = () => {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "SUPER_ADMIN",
  });

  const [errors, setErrors] = useState({});
  const [strength, setStrength] = useState(0);

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validate = () => {
    const errs = {};
    const pwd = formData.password;

    if (!formData.firstName.trim()) errs.firstName = "First name is required.";
    if (!formData.lastName.trim()) errs.lastName = "Last name is required.";
    if (!isValidEmail(formData.email)) errs.email = "Invalid email address.";
    if (!minLength(pwd)) errs.password = "Password must be at least 8 characters.";
    else {
      if (!isNumber(pwd)) errs.password = "Password must include a number.";
      if (!isLowercaseChar(pwd)) errs.password = "Password must include a lowercase letter.";
      if (!isUppercaseChar(pwd)) errs.password = "Password must include an uppercase letter.";
      if (!isSpecialChar(pwd)) errs.password = "Password must include a special character.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));

    if (name === "password") {
      const currentStrength = strengthIndicator(value);
      setStrength(currentStrength);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const resultAction = await dispatch(signup(formData));
      if (signup.fulfilled.match(resultAction)) {
        toast.success("Signup successful!");
        setFormData({ firstName: "", lastName: "", email: "", password: "", role: "SUPER_ADMIN" });
        setStrength(0);
      } else {
        toast.error(resultAction.payload || "Signup failed");
      }
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  const { label, color } = strengthColor(strength);

  return (
    <div className="w-full max-w-md space-y-6">
      <h2 className="text-3xl font-bold">Create Your Account 🎉</h2>
      <p className="text-gray-500">Sign up to start your journey</p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex gap-4">
          <div className="relative w-1/2">
            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.firstName && <p className="text-red-500 text-xs">{errors.firstName}</p>}
          </div>

          <div className="relative w-1/2">
            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.lastName && <p className="text-red-500 text-xs">{errors.lastName}</p>}
          </div>
        </div>

        <div className="relative">
          <MdEmail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
        </div>

       <div className="relative">
  <RiLockPasswordLine className="absolute left-3 top-2.5 text-gray-400 pointer-events-none" />
  <input
    type="password"
    placeholder="Password"
    name="password"
    value={formData.password}
    onChange={handleChange}
    className="w-full h-10 pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
  />
  
  {errors.password && (
    <p className="text-red-500 text-xs mt-1">{errors.password}</p>
  )}

  {formData.password && (
    <div className="mt-2">
      <div className={`h-1 rounded-full ${color}`} style={{ width: `${strength * 20}%` }}></div>
      <span className="text-xs text-gray-600 mt-1 block">{label}</span>
    </div>
  )}
</div>


        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 mt-3 transition duration-300 text-white font-semibold py-2 rounded-lg"
        >
          Sign Up
        </button>
      </form>

      <div className="flex items-center justify-between text-sm">
        <span>Already have an account?</span>
        <a href="/" className="hover:underline text-green-600 font-semibold">
          Login
        </a>
      </div>

      <div className="flex items-center gap-2">
        <hr className="flex-1 border-gray-300" />
        <span className="text-sm text-gray-400">OR</span>
        <hr className="flex-1 border-gray-300" />
      </div>

      <SocialButtons />
    </div>
  );
};

export default SignupForm;
