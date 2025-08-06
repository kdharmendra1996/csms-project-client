import React, { useState } from "react";
import { FaEnvelope, FaKey } from "react-icons/fa";
import { Button, Modal, ModalBody, ModalHeader } from "flowbite-react";
import { toast } from "react-toastify";
import { requestPasswordReset, confirmPasswordReset } from "../../auth/AuthService";

const ResetPasswordModal = ({ email }) => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Step 2 fields
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const closeAll = () => {
    setIsOpen(false);
    setStep(1);
    setCode("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleResetPassword = async () => {
    setLoading(true);
    try {
      await requestPasswordReset(email);
      toast.success(`Reset password email sent to ${email}`);
      setStep(2); // Move to next step
    } catch (error) {
      toast.error(error.message || "Failed to send reset password email.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmReset = async () => {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await confirmPasswordReset(email, code, newPassword);
      toast.success("Password has been reset successfully");
      closeAll();
    } catch (error) {
      toast.error(error.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white bg-green-500 hover:bg-green-600"
      >
        <FaEnvelope /> Send Reset Password Email
      </button>

      <Modal show={isOpen} onClose={closeAll} size="md" popup>
        <ModalHeader />
        <ModalBody>
          {step === 1 ? (
            <div className="text-center">
              <FaEnvelope className="mx-auto mb-4 text-green-600 text-4xl" />
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                Send Password Reset Email?
              </h3>
              <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                A reset link will be sent to <strong>{email}</strong>
              </p>
              <div className="flex justify-center gap-4">
                <Button color="gray" onClick={closeAll}>
                  Cancel
                </Button>
                <Button
                  color="success"
                  onClick={handleResetPassword}
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Email"}
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <div className="text-center">
                <FaKey className="mx-auto mb-2 text-green-600 text-4xl" />
                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                  Enter Reset Code & New Password
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Check your email for the code.
                </p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleConfirmReset();
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  placeholder="Enter verification code"
                  className="w-full p-2 border rounded"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="New Password"
                  className="w-full p-2 border rounded"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full p-2 border rounded"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <div className="flex justify-between mt-4">
                  <Button color="gray" onClick={closeAll}>
                    Cancel
                  </Button>
                  <Button type="submit" color="success" disabled={loading}>
                    {loading ? "Resetting..." : "Reset Password"}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </ModalBody>
      </Modal>
    </>
  );
};

export default ResetPasswordModal;
