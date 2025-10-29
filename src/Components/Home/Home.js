import "./Home.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import Profile from "../profile/Profile";

function Home() {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [loginStatus, setLoginStatus] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);


  useEffect(() => {
    const status = sessionStorage.getItem("LoginStatus");
    setLoginStatus(status === "true");
  }, []);

  const handleSignin = () => {
    navigate('/signin');
  };

  const handleSignup = () => {
    navigate('/signup');
  };

  const handleLogout = () => {
    sessionStorage.clear();
    setLoginStatus(false);
    setDropdownOpen(false);
    navigate('/');
   
  };

  const toggleProfile = () => {
    setShowProfile(prev => !prev);
    setDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setDropdownOpen(true);
  };

  const closeDropdown = () => {
    setDropdownOpen(false);
  };

  return (
    <>
      {showProfile && <Profile onClose={toggleProfile} />}
      <div className="main">
        <div className="a">
          <div className="logo">My Company</div>
          <div className="a1">Home</div>
          <div className="a2">About</div>
          <div className="a3">Services</div>
          <div className="a4">Portfolio</div>
          <div className="a8">Contact Us</div>

          {!loginStatus ? (
            <>
              <button onClick={handleSignin} className="button">Sign In</button>
              <button onClick={handleSignup} className="button">Sign Up</button>
            </>
          ) : (
            <div
              className="account-dropdown"
              onMouseEnter={toggleDropdown}
              onMouseLeave={closeDropdown}
            >
              <button className="button account-btn">
                <FontAwesomeIcon icon={faUser} /> My Account
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div onClick={toggleProfile}>Profile</div>
                  <div onClick={handleLogout}>Logout</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="main1">
        <h2 className="h21">Welcome to Our Company</h2>
        <p className="p17">
          We are a leading provider of innovative tech solutions,
          delivering quality services that drive business success.
        </p>
      </div>
    </>
  );
}

export default Home;
