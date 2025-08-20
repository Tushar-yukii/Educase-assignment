import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-bold mb-2">Sign in to your PopX account</h2>
        <p> Lorem ipsum dolor sit amet,</p>
        <p>consectetur adipiscing elit.</p>

        <form className="space-y-4 py-7">
          <input
            type="email"
            placeholder="Enter Email Address"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="password"
            placeholder="Enter Password"
            className="w-full p-3 border rounded-lg"
          />

          <Link to="/account-settings">
            <button
              type="button"
              className="w-full py-3 bg-purple-300 text-white rounded-lg"
            >
              Login
            </button>
          </Link>
        </form>
      </div>
    </div>
  );
}
