

import React, { Fragment, useContext, useEffect, useState } from 'react';
import { FaBan, FaBuilding, FaUser, FaUserSlash } from 'react-icons/fa';
import { CustomSelectField } from '../../../components/inputs/Select';
import { useDispatch, useSelector } from 'react-redux';
import { DarkModeContext } from '../../../theme/DarkModeContext';

import CustomButton from '../../../components/CustomButton';
import { fetchUserById, updateUser } from '../../../hooks/userActions';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import UpdateFloatingInputBox from '../../../components/inputs/UpdateFloatingInputBox';
import UpdateFloatingSelectBox from '../../../components/inputs/UpdateFloatingSelectBox';
import { fetchOrgSummaries, getOrganizationsByAdminIdPaged, getVisibleOrganizationsByOrgType } from '../../../hooks/organizationThunks';
import EditButton from '../../../components/EditButton';
import { disableUser, enableUser } from '../../../auth/AuthService';
import ResetPasswordModal from '../../../pages/authentication/ResetPasswordModal';
import { SiParrotsecurity } from 'react-icons/si';
import Accordion from '../../../components/Accordion/Accordion';
import PageSectionHeader from '../../../components/PageSectionHeader';

// Basic validators
const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const validatePhoneNumber = (phone) =>
  /^\d{10}$/.test(phone);

const validatePassword = (password) =>
  password.length >= 6;

const UpdateOperaterOrg = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { darkMode } = useContext(DarkModeContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  

  const { userInfo } = useSelector((state) => state.user);
  const { user: me } = useSelector((state) => state.users);
  const { visibleOrganizationsByOrgType } = useSelector((state) => state.organization);

  const userRole = userInfo?.jwtRoles || [];
  const pesId = userInfo?.pesId;
  const adminId = userInfo?.userId;

  const canEdit = userRole.includes("SUPER_ADMIN") || userRole.includes("ADMIN");

  const [formData, setFormData] = useState({
    role: '',
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    setPassword: false,
    password: '',
    organization: '',
    orgType: '', // new
  });

  const [formErrors, setFormErrors] = useState({});
  const [isEditable, setIsEditable] = useState(false);

  useEffect(() => {
    if (!pesId || !adminId) return;

    if (userRole.includes("SUPER_ADMIN")) {
      dispatch(fetchOrgSummaries());
    } else if (userRole.includes("ADMIN")) {
      dispatch(getVisibleOrganizationsByOrgType({ pesId, adminId, orgType: me?.orgType }));

    }

    if (id) {
      dispatch(fetchUserById(id));
    }
  }, [pesId, adminId, userRole, dispatch, id]);

  useEffect(() => {
    if (me) {
      setFormData({
        role: me.role || '',
        firstName: me.firstName || '',
        lastName: me.lastName || '',
        email: me.email || '',
        phoneNumber: me.phoneNumber || '',
        setPassword: false,
        password: '',
        organization: me.orgId || '',
        orgType: me.orgType || '', // set value
      });
    }
  }, [me]);
 
const [statusLoading, setStatusLoading] = useState(false);
const organizations = visibleOrganizationsByOrgType || [];


const handleToggleUserStatus = async () => {
  if (!me?.email) {
    toast.error("User email is missing");
    return;
  }

  try {
    const action = me.enabled ? disableUser : enableUser;
    const message = me.enabled ? "disabled" : "enabled";

    await action(me.email); // Calls disableUser(email) or enableUser(email)
    toast.success(`User successfully ${message}`);

    dispatch(fetchUserById(id)); // Refresh user data
  } catch (error) {
    toast.error(`Failed to ${me.enabled ? "disable" : "enable"} user: ${error.message}`);
  }
};


  const getRoleOptions = () => {
    if (userRole.includes("SUPER_ADMIN")) {
      return ["ADMIN", "OPERATOR", "MANAGER", "VIEWER"];
    } else if (userRole.includes("ADMIN")) {
      return ["OPERATOR", "MANAGER", "VIEWER","VENDOR","SUPPORT"];
    }
    return [];
  };

  const orgTypeOptions = [
    { label: "Government", value: "GOVERNMENT" },
    { label: "Private", value: "PRIVATE" },
    { label: "Factory", value: "FACTORY" },
    { label: "Residential", value: "RESIDENTIAL" },
    { label: "Commercial", value: "COMMERCIAL" },
    { label: "CPO", value: "CPO" },
    { label: "EMSP", value: "EMSP" },
    { label: "LCP", value: "LCP" },
    { label: "DCP", value: "DCP" },
    { value: "VENDOR" },
  ].filter((opt) => {
    if (userRole.includes("SUPER_ADMIN"))
      return ["CPO", "EMSP", "LCP", "VENDOR"].includes(opt.value);
    if (userRole.includes("ADMIN"))
      return ["LCP", "VENDOR", "FACTORY", "RESIDENTIAL", "COMMERCIAL"].includes(opt.value);
    return false;
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!formData.firstName.trim()) errors.firstName = "First name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!validateEmail(formData.email)) errors.email = "Invalid email format";
    if (!formData.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
    else if (!validatePhoneNumber(formData.phoneNumber)) errors.phoneNumber = "Invalid phone number";
    if (!formData.organization) errors.organization = "Organization is required";
    if (!formData.role) errors.role = "Role is required";
    if (!formData.orgType) errors.orgType = "Org Type is required";

    if (formData.setPassword) {
      if (!formData.password.trim()) errors.password = "Password is required";
      else if (!validatePassword(formData.password)) errors.password = "Password must be at least 6 characters";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const payload = { ...formData, userId: id };
    if (!formData.setPassword) delete payload.password;

    try {
      await dispatch(updateUser(id, payload));
      navigate("/dashboard/operators");
      setIsEditable(false);
    } catch (err) {
      toast.error("Failed to update operator");
    }
  };

  const handleDelete = () => {
    toast.info("Delete functionality coming soon.");
  };

  const renderInput = (label, name, type = "text") => (
    <UpdateFloatingInputBox
      label={label}
      name={name}
      value={formData[name]}
      onChange={handleInputChange}
      disabled={!isEditable}
      type={type}
      error={formErrors[name]}
    />
  );

  const renderSelect = (label, name, options) => (
    <UpdateFloatingSelectBox
      label={label}
      name={name}
      value={formData[name]}
      onChange={(e) => handleSelectChange(name, e.target.value)}
      options={options}
      disabled={!isEditable}
      error={formErrors[name]}
    />
  );

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
        <div className={`relative z-10 p-4 md:p-6 lg:p-8 ${darkMode ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white" : ""}`}>
          

       <PageSectionHeader
  paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Create Operators", to: "/dashboard/admin/new-operators" },
              { label: "Your Organisation" },
            ]}
  icon={FaUser}
  title="   Manage Your Operators"
  actions={
      !isEditable ? (
        <EditButton type="button" color="success" onClick={() => setIsEditable(true)}>
          Edit Operators
        </EditButton>
      ) : (
        <EditButton type="button" color="warning" onClick={() => setIsEditable(false)}>
          Cancel Edit
        </EditButton>
      )
    
  }
/>
          <div className="mt-8">
           
            <div className="relative py-10 px-6 md:px-12 bg-green-600 overflow-hidden">

              <div
                className={`absolute inset-0 clip-path-custom ${darkMode ? "bg-blue-800" : "bg-gray-100"
                  }`}
                aria-hidden="true"
              />
              <section className="relative">
                <form onSubmit={handleUpdate} className="relative space-y-4 z-10">
                 <div className={`flex bg-white p-6 rounded shadow gap-6 flex-wrap md:flex-nowrap
                ${
        darkMode
          ? "bg-gradient-to-br from-blue-950 to-blue-700 text-gray-200"
          : "bg-white text-black"
      }
                `}>
  {/* Image Container (Fixed Width) */}
  <div className="w-[250px] flex-shrink-0">
    <img
      src="/hacker.png"
      width="250"
      height="250"
      alt="Hacker Illustration"
      className="object-cover w-full h-full rounded"
    />
  </div>

  {/* Form Content (Flexible) */}
  <div
    className={`grid grid-cols-1 md:grid-cols-3 space-y-6 gap-6 flex-grow`}
  >
    {renderSelect("Org Type", "orgType", orgTypeOptions.map((opt) => opt.value))}

    <div className="-mt-4">
      <CustomSelectField
        label="Organisation"
        name="organization"
        value={formData.organization}
        onChange={(e) => handleSelectChange("organization", e.target.value)}
        options={organizations}
        error={formErrors.organization}
        disabled={!isEditable}
      />
    </div>

    {renderSelect("Role", "role", getRoleOptions())}
    {renderInput("First Name", "firstName")}
    {renderInput("Last Name", "lastName")}
    {renderInput("Email", "email")}
    {renderInput("Phone Number", "phoneNumber")}

    {isEditable && (
      <>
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
        {formData.setPassword &&
          renderInput("Password", "password", "password")}
      </>
    )}
  </div>
</div>


                  
<div
  className={`mt-6 max-w-5xl mx-auto relative rounded-lg shadow-md p-4 ${
    darkMode ? "bg-blue-900" : "bg-white"
  }`}
>
  <Accordion
    isOpen={isOpen}
    toggle={() => setIsOpen(!isOpen)}
    icon={<SiParrotsecurity size={16} />}
    title="Action"
    type="button"
  >
    {/* Reset Password Section */}
    <div className="mb-6">
      <h4 className="font-semibold mb-1 text-black dark:text-white">
        Reset Operator Password
      </h4>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        Sends a reset password email to the operator.
      </p>
      <ResetPasswordModal email={formData.email} />
    </div>

    <hr className="my-6 border-t border-gray-300 dark:border-gray-600" />

    {/* Danger Zone Section */}
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-red-600">Danger Zone</h3>
      <p className="text-xs text-gray-600 dark:text-gray-300">
        Prevent the user from signing in on the platform.
      </p>

      {(userRole.includes("SUPER_ADMIN") || userRole.includes("ADMIN")) && (
        <CustomButton
          className="gap-2"
          type="button"
          color="danger"
          onClick={handleToggleUserStatus}
          disabled={statusLoading}
        >
          <FaBan />
          {statusLoading
            ? "Processing..."
            : me?.enabled
            ? "Disable User"
            : "Enable User"}
        </CustomButton>
      )}
    </div>
  </Accordion>
</div>

{/* Submit/Cancel buttons */}
{canEdit && isEditable && (
  <div className="flex flex-wrap justify-end gap-3 pt-6 max-w-5xl mx-auto">
    <CustomButton type="submit" color="success">
      Update
    </CustomButton>
    <CustomButton type="button" color="warning" onClick={() => setIsEditable(false)}>
      Cancel
    </CustomButton>
  </div>
)}

                </form>
              </section>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default UpdateOperaterOrg;
