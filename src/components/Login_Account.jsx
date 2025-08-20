import React from "react";
import { Link } from "react-router-dom";

const Login_Account = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-9">
        <h2 className="text-2xl font-bold mb-2">Welcome to PopX</h2>
        <p className="text-gray-500 mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <Link to="/create-account">
          <button className="w-full py-3 mb-4 bg-purple-600 text-white rounded-lg">
            Create Account
          </button>
        </Link>

        <Link to="/login">
          <button className="w-full py-3 bg-purple-100 text-purple-700 rounded-lg">
            Already Registered? Login
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Login_Account;
