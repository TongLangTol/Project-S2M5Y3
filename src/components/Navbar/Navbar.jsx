import React, { useState } from 'react'
import Logo from "../../assets/logo.png";
import { IoMdSearch } from "react-icons/io";

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const username = e.target.username.value;
    const password = e.target.password.value;

    if (password.length < 8) {
    alert("Password must be at least 8 characters!");
    return;
  }

    console.log("Username:", username);
    console.log("Password:", password);

    setSuccessMsg("Login Successful!");
    setShowLogin(false);
    setIsLoggedIn(true);

    setTimeout(() => {
      setSuccessMsg("");
    }, 2000);
  };
  return (
    <div className="sticky top-0 z-50 w-full">
        <div className="bg-primary">
            <div className="container">
                <div className="flex justify-between items-center">
                    <div className="flex gap-8 items-center text-white">
                        <a href='#'>
                            <img src={Logo} alt="Logo" className="w-16" />
                        </a>
                        <div>
                            <ul className="flex gap-6 items-center">
                                <li>
                                    <a href="#"
                                    className="cursor-pointer"
                                    >Explore</a>
                                </li>
                                <li>
                                    <a href="#"
                                    className="cursor-pointer"
                                    >Release</a>
                                </li>
                                <li className="relative">
                                    <input
                                        type="search"
                                        name="search"
                                        id="search"
                                        placeholder="Search Name..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="bg-gray-700 px-4 py-2 rounded-2xl"
                                    />
                                    <IoMdSearch 
                                    className="absolute top-1 translate-y-1/2 right-3" />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="text-white">
  <ul className="flex gap-4 items-center">

    {!isLoggedIn && (
      <>
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setShowLogin(true);
            }}
            className="bg-gradient-to-r from-gray-600 text-white px-3 py-1 rounded-2xl font-semibold"
          >
            Login
          </a>
        </li>

        <li>
          <a
            href="#"
            className="bg-gradient-to-r from-purple-800 to-blue-700 text-white px-3 py-1 rounded-2xl font-semibold"
          >
            Sign Up
          </a>
        </li>
      </>
    )}

    {isLoggedIn && (
      <li className="text-green-400 font-semibold">
        Welcome User
      </li>
    )}

  </ul>
</div>
                </div>
            </div>
        </div>
        {successMsg && (
  <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50">
    {successMsg}
  </div>
)}
        {showLogin && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
    <div className="bg-white p-6 rounded-lg w-80">
      <h2 className="text-black text-xl font-bold mb-4">Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          className="w-full border p-2 mb-3 rounded text-black"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-2 mb-3 rounded text-black"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setShowLogin(false)}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Close
          </button>
        </div>
      </form>
    </div>
  </div>
)}
    </div>
  )
}

export default Navbar