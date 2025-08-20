import { Link } from "react-router-dom";
import RadioButtons from "./RadioButtons";

export default function CreateAccount() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-9">
        <h2 className="text-xl font-bold mb-6">Create your PopX account</h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Company Name"
            className="w-full p-3 border rounded-lg"
          />
          <p>
            Are you an agency? <RadioButtons />
          </p>

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 text-white rounded-lg"
          >
            Create Account
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600 font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
