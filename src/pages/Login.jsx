import { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase.js";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Wrong email or password. Try again or sign up.");
    }
  };

  const handleGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (err) {
      setError("Google login failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-center">
          Welcome back to Akiba
        </h1>
        <p className="text-sm text-gray-500 text-center mt-1">
          Know where your M-Pesa money goes.
        </p>
        {error && (
          <p className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mt-4">
            {error}
          </p>
        )}
        <form onSubmit={handleLogin} className="mt-6 space-y-3">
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
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 text-sm"
          />
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium">
            Log In
          </button>
        </form>
        <button
          onClick={handleGoogle}
          className="w-full border py-3 rounded-xl mt-3 text-sm font-medium"
        >
          Continue with Google
        </button>
        <p className="text-sm text-center mt-4 text-gray-500">
          No account?{" "}
          <Link to="/signup" className="text-blue-600 font-medium">
            Sign Up Free
          </Link>
        </p>
        <p className="text-xs text-center mt-2">
          <Link to="/" className="text-gray-400">
            ← Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
