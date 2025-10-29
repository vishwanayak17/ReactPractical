// Profile.js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Profile.css";


function Profile({ onClose }) {
  const [Username, setUsername] = useState("");
  const [Email, setEmail] = useState("");
  const [PhoneNumber, setPhoneNumber] = useState("");
  const [Password, setPassword] = useState("");
  const [Confirm, setConfirm] = useState("");
  const [ConfirmPasswordError, setConfirmPasswordError] = useState("");
  const [MobileNoValidationError, setMobileNoError] = useState("");

  const navigate = useNavigate()

  // ✅ Validation functions
  const validatePassword = (password) => {
    if (!password) return "Please enter the password first.";
    if (password.length < 8) return "Password must be at least 8 characters long.";
    if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
    if (!/[a-z]/.test(password)) return "Password must include at least one lowercase letter.";
    if (!/[0-9]/.test(password)) return "Password must include at least one number.";
    if (!/[@#$!%*?&]/.test(password)) return "Password must include at least one special character (@, #, $, etc.).";
    return "";
  };

  const validateMobileNo = (mobileNo) => {
    if (!mobileNo) return "Please enter a mobile number.";
    if (!/^[0-9]{10}$/.test(mobileNo)) return "Mobile number must be exactly 10 digits.";
    return "";
  };

  // ✅ Load old data (from SignUp)
  useEffect(() => {
    setUsername(sessionStorage.getItem("Username") || "");
    setEmail(sessionStorage.getItem("Email") || "");
    setPhoneNumber(sessionStorage.getItem("Phone") || "");
    setPassword(sessionStorage.getItem("Password") || "");
    setConfirm(sessionStorage.getItem("ConfirmPassword") || "");
  }, []);

  // ✅ Save updated profile
  const handleProfile = () => {
    const passwordValidationError = validatePassword(Password);
    const mobileNoError = validateMobileNo(PhoneNumber);

    setConfirmPasswordError(passwordValidationError);
    setMobileNoError(mobileNoError);

    if (passwordValidationError || mobileNoError) return;

    if (Password !== Confirm) {
      setConfirmPasswordError("Passwords do not match");
      return;
    }

    // ✅ Update sessionStorage (SignUp ke data me change)
    sessionStorage.setItem("Username", Username);
    sessionStorage.setItem("Email", Email);
    sessionStorage.setItem("Phone", PhoneNumber);
    sessionStorage.setItem("Password", Password);
    sessionStorage.setItem("ConfirmPassword", Confirm);

    alert("Profile updated successfully!");
    navigate('/signin');
    onClose(); // Modal close karne ke liye
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Profile Info</h2>

        <input
          type="text"
          placeholder="Username"
          className="input"
          onChange={(e) => setUsername(e.target.value)}
          value={Username}
        />

        <input
          type="email"
          placeholder="Email"
          className="input"
          onChange={(e) => setEmail(e.target.value)}
          value={Email}
        />

        <input
          type="text"
          placeholder="Contact"
          className="input"
          onChange={(e) => setPhoneNumber(e.target.value)}
          value={PhoneNumber}
        />
        {MobileNoValidationError && <div style={{ color: "red" }}>{MobileNoValidationError}</div>}

        <input
          type="password"
          placeholder="Password"
          className="input"
          onChange={(e) => setPassword(e.target.value)}
          value={Password}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="input"
          onChange={(e) => setConfirm(e.target.value)}
          value={Confirm}
        />
        {ConfirmPasswordError && <div style={{ color: "red" }}>{ConfirmPasswordError}</div>}

        <div className="button-container">
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
          <button className="save-btn" onClick={handleProfile}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
