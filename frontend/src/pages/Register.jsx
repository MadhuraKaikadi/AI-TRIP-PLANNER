import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form.name, form.email, form.password);
      toast.success("Account created!");
      navigate("/dashboard");
    } catch (err) {
      const message = err.response?.data?.message;
      if (message?.includes("already exists")) {
        toast.error("An account with this email already exists. Please login instead.");
      } else {
        toast.error(message || "Registration failed");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto px-5 py-20">
      <h1 className="font-display text-3xl font-semibold mb-2">Create your account</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">Start planning trips in minutes.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
        />
        <input
          type="email"
          required
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="Password (min 6 characters)"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-amber text-white font-medium hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Sign up"}
        </button>
      </form>

      <p className="text-sm text-center mt-6 text-ink/60 dark:text-mist/60">
        Already have an account?{" "}
        <Link to="/login" className="text-amber font-medium hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
};

export default Register;
