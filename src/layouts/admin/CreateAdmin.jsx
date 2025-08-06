import React, { Fragment, useContext, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { BsEnvelope } from "react-icons/bs";
import { floatingInputs } from "../../components/inputs/Input";
import { floatingSelect2 } from "../../components/inputs/Select";
import Breadcrumb from "../../components/Breadcrumb";
import { DarkModeContext } from "../../theme/DarkModeContext";
import { createAdminOrOperator } from "../../hooks/userActions";
import { toast } from "react-toastify";
import PageHeader from "../../components/PageHeader";

const CreateOperatorBySuperAdmin = () => {
  const dispatch = useDispatch();
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    role: "",
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    setPassword: false,
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { role, firstName, lastName, email, phoneNumber, password, setPassword } = formData;

    // ✅ Frontend Validation
    if (!role) return toast.error("Role is required");
    if (!firstName.trim()) return toast.error("First name is required");
    if (!lastName.trim()) return toast.error("Last name is required");
    if (!email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(email)) return toast.error("Enter a valid email address");
    if (!phoneNumber.trim()) return toast.error("Phone number is required");
    if (!/^[6-9]\d{9}$/.test(phoneNumber)) return toast.error("Enter a valid 10-digit phone number");

    if (setPassword && (!password.trim() || password.length < 6)) {
      return toast.error("Password must be at least 6 characters");
    }

    const pesId = userInfo?.pesId;
    const adminId = userInfo?.userId;

    const userData = {
      role,
      firstName,
      lastName,
      email,
      phoneNumber,
      password: setPassword ? password : undefined,
    };

    try {
      setLoading(true);
      await dispatch(createAdminOrOperator(pesId, adminId, userData));

      setFormData({
        role: "",
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        setPassword: false,
        password: "",
      });
    } catch (error) {
      // This block will be hit only if `createAdminOrOperator` rethrows errors (which it currently doesn't)
    } finally {
      setLoading(false);
    }
  };

  const getRoleOptions = () => ["ADMIN", "OPERATOR", "MANAGER", "VIEWER"];

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
        <div
          className={`relative z-10 p-4 md:p-6 lg:p-8 ${
            darkMode ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white" : ""
          }`}
        >
          
 <PageHeader
  icon={FaUserPlus}
  title="Add Operators"
   paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Create Operator", to: "/dashboard/admin/new-operator" },
            ]}
/>

          <div className="mt-8">
            

            <div className="relative py-10 px-6 md:px-12 bg-green-600 overflow-hidden">
              <div className="absolute inset-0 bg-gray-100 clip-path-custom" aria-hidden="true" />

              <form onSubmit={handleSubmit} className="p-1 space-y-4 relative">
                <div className="grid grid-cols-1 md:grid-cols-3 p-6 shadow space-y-6 bg-white gap-6">
                  {floatingSelect2("Role", "role", formData.role, getRoleOptions(), handleInputChange)}
                  {floatingInputs("First Name", "firstName", formData.firstName, "text", null, handleInputChange)}
                  {floatingInputs("Last Name", "lastName", formData.lastName, "text", null, handleInputChange)}
                  {floatingInputs("Email ID", "email", formData.email, "email", BsEnvelope, handleInputChange)}
                  {floatingInputs("Phone Number", "phoneNumber", formData.phoneNumber, "tel", null, handleInputChange)}

                  <div className="flex items-center space-x-2 mt-4 col-span-full">
                    <input
                      type="checkbox"
                      id="setPassword"
                      name="setPassword"
                      checked={formData.setPassword}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="setPassword" className="font-medium text-sm">
                      Set Password
                    </label>
                  </div>

                  {formData.setPassword && (
                    <div className="col-span-full">
                      {floatingInputs("Password", "password", formData.password, "password", null, handleInputChange)}
                    </div>
                  )}
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`px-4 py-2 text-white rounded-full text-sm shadow ${
                      loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {loading ? "Creating..." : "Create"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default CreateOperatorBySuperAdmin;
