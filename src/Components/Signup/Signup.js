import { useState } from "react";
import "./Signup.css";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [FullName, setFullName] = useState("");
  const [EmailID, setEmailID] = useState("");
  const [PhoneNumber, setPhoneNumber] = useState("");
  const [CreateUsername, setCreateUsername] = useState("");
  const [CreatePassword, setCreatePassword] = useState("");
  const [ConfirmPassword, setConfirmPassword] = useState("");
  const [ConfirmPasswordError, setConfirmPasswordError] = useState("");
  const [MobileNoValidationError ,setMobileNoError ] = useState("");

  // ✅ Improved password validation logic
  const validatePassword = (password) => {
    if (!password) {
      return "Please enter the password first.";
    }
    if (password.length < 8) {
      return "Password must be at least 8 characters long.";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must include at least one uppercase letter.";
    }
    if (!/[a-z]/.test(password)) {
      return "Password must include at least one lowercase letter.";
    }
    if (!/[0-9]/.test(password)) {
      return "Password must include at least one number.";
    }
    if (!/[@#$!%*?&]/.test(password)) {
      return "Password must include at least one special character (@, #, $, etc.).";
    }
    return "";
  };
  const validateMobileNo = (mobileNo) => {
    if(mobileNo.length < 10){
      return("Mobile Number Must be 10 digit");
    }
  }

  const handleSignup = () => {
    // Step 1: Validate password
    const passwordValidationError = validatePassword(CreatePassword);
    setConfirmPasswordError(passwordValidationError);
    const MobileNoValidationError = validateMobileNo(PhoneNumber);
    setMobileNoError(MobileNoValidationError);

    if (passwordValidationError) {
      return;
    }

    // Step 2: Check confirm password
    if (CreatePassword !== ConfirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
      return;
    } else {
      setConfirmPasswordError("");
    }

    // Step 3: If everything is valid, store data
    sessionStorage.setItem("Name", FullName);
    sessionStorage.setItem("Email", EmailID);
    sessionStorage.setItem("Phone", PhoneNumber);
    sessionStorage.setItem("Username", CreateUsername);
    sessionStorage.setItem("Password", CreatePassword);
    sessionStorage.setItem("ConfirmPassword", ConfirmPassword);
    sessionStorage.setItem("LoginStatus", true);

    alert("Registration Successful!");
    navigate("/signin");
  };

  return (
    <div className="main2">
      <div className="page">
        <h4 className="h4">Sign Up Page</h4>

        <div className="main3">
          <label>Full Name:</label>
          <input
            type="text"
            placeholder="Enter Your Full Name"
            onChange={(e) => setFullName(e.target.value)}
            value={FullName}
          />
        </div>

        <div className="main4">
          <label>Email Id:</label>
          <input
            type="email"
            placeholder="Enter Your Email Id"
            onChange={(e) => setEmailID(e.target.value)}
            value={EmailID}
          />
        </div>

        <div className="main5">
          <label>Phone Number:</label>
          <input
            type="tel"
            placeholder="Enter Your Phone Number"
            onChange={(e) => setPhoneNumber(e.target.value)}
            value={PhoneNumber}
          />
          {MobileNoValidationError && (
            <div className="error-message" id="errormessage" style={{ color: "red" }}>
              {MobileNoValidationError}
            </div>
          )}
        </div>

        <div className="main6">
          <label>Create Username:</label>
          <input
            type="text"
            placeholder="Create a Strong Username"
            onChange={(e) => setCreateUsername(e.target.value)}
            value={CreateUsername}
          />

          <label>Create Password:</label>
          <input
            type="password"
            placeholder="Use @, #, numbers"
            onChange={(e) => setCreatePassword(e.target.value)}
            value={CreatePassword}
          />

          <label>Confirm Password:</label>
          <input
            type="password"
            placeholder="Re-enter Password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            value={ConfirmPassword}
          />

          {/* ✅ Show password validation errors here */}
          {ConfirmPasswordError && (
            <div className="error-message" id="errormessage" style={{ color: "red" }}>
              {ConfirmPasswordError}
            </div>
          )}
        </div>

        <div className="main7">
          <h4 onClick={handleSignup}>Signup</h4>
          <p className="p1">
            Already have an account? <span onClick={() => navigate("/signin")}>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
