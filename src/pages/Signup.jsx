import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) return setError("Please enter your full name.");
    try {
      await signup(email, password, name);
      navigate("/dashboard");
    } catch (err) {
      if (err.code === "auth/email-already-in-use")
        setError("This email is already registered. Log in instead.");
      else if (err.code === "auth/weak-password")
        setError("Password should be at least 6 characters.");
      else setError("Could not create account. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-center">
          Create your Akiba account
        </h1>
        <p className="text-sm text-gray-500 text-center mt-1">
          Free. No M-Pesa PIN needed.
        </p>
        {error && (
          <p className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mt-4">
            {error}
          </p>
        )}
        <form onSubmit={handleSignup} className="mt-6 space-y-3">
          <input
            type="text"
            required
            placeholder="Full Name - e.g. David Mwonge"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 text-sm"
          />
          <input
            type="password"
            required
            placeholder="Password (6+ characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 text-sm"
          />
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium">
            Sign Up Free
          </button>
        </form>
        <p className="text-sm text-center mt-4 text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
