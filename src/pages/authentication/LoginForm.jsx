
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { toast } from "react-toastify";

import SocialButtons from "./SocialButtons";
import { authService, loginFailure, loginSuccess } from "../../hooks/authService";
import { doLogin } from "../../utils/authUtils";

const LoginForm = () => {
  const dispatch = useDispatch();


  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setCredentials({ ...credentials, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await authService.login(credentials);
      const tokens = data.AuthenticationResult || data;


      // localStorage.setItem("idToken", tokens?.idToken);
      // localStorage.setItem("accessToken", tokens?.accessToken);
      // localStorage.setItem("refreshToken", tokens?.refreshToken);



      dispatch(
        loginSuccess({
          idToken: tokens.IdToken,
          accessToken: tokens.AccessToken,
          refreshToken: tokens.RefreshToken,
        })
      );
      doLogin(data, () => {
        toast.success('Login Successfull');
        navigate(`/dashboard`);
      });

    }catch (error) {
  const message = error.response?.data?.error || error.message || "Login failed";
  toast.error(message);
  dispatch(loginFailure(message));
}
 finally {
      setLoading(false);
    }
  };



  return (
    <div className="w-full max-w-md space-y-6">
      <div className="w-full max-w-md space-y-6">
        <h2 className="text-3xl font-bold t-1">Welcome Back 👋</h2>
        <p className="text-gray-500">Login to access your dashboard</p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="relative">
            <MdEmail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full pl-10 pr-4 py-2 border-0 border-b-2 border-gray-300 focus:outline-none focus:border-green-500"
            />
          </div>

          <div className="relative">
            <label htmlFor="password" className="sr-only">Password</label>
            <RiLockPasswordLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full pl-10 pr-4 py-2 border-0 border-b-2 border-gray-300 bg-transparent focus:outline-none focus:border-green-500 transition-all duration-200"
            />
          </div>

          <div className="flex justify-end text-sm mt-1">
            <a href="/forgot-password" className="t-1 hover:underline font-medium">
              Forgot Password?
            </a>
          </div>


          <button
            type="submit"
            className="w-full green-bg hover:bg-green-700 text-white font-semibold py-2 rounded-sm mt-3"
          >
            Login
          </button>
        </form>

        <div className="flex items-center justify-between text-sm">
          <span>Don't have an account?</span>
          <a href="/register" className="t-1 hover:underline">
            Register
          </a>
        </div>

        <div className="flex items-center gap-2">
          <hr className="flex-1" />
          <span className="text-sm text-gray-400">OR</span>
          <hr className="flex-1" />
        </div>


        <SocialButtons />
      </div>
    </div>
  );
};

export default LoginForm;
