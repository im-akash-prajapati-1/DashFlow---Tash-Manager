import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import API from "../../services/api";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { validateLogin } from "../../utils/validators";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const onSubmit = async (data) => {
    const errors = validateLogin(data);
    if (Object.keys(errors).length > 0) {
      alert(Object.values(errors)[0]);
      return;
    }

    try {
      const res = await API.post("/auth/login", data);
      setUser(res.data.user);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/3297593/pexels-photo-3297593.jpeg')",
      }}
    >
      <div className="glass-container w-[400px] h-[450px] flex items-center justify-center shadow-xl p-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full text-white relative"
        >
          <h2 className="text-3xl text-center mb-6 font-semibold">Login</h2>

          <div className="relative glass-input w-full mb-6">
            <input
              {...register("email")}
              type="email"
              placeholder=" "
              className="w-full h-12 bg-transparent outline-none px-2 text-white"
            />
            <label className="glass-label">Email</label>
          </div>

          <div className="relative glass-input w-full mb-4">
            <input
              {...register("password")}
              type="password"
              placeholder=" "
              className="w-full h-12 bg-transparent outline-none px-2 text-white"
            />
            <label className="glass-label">Password</label>
          </div>

          <div className="flex justify-between text-sm mb-5">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-white" /> Remember me
            </label>
            <Link to="#" className="hover:underline">
              Forgot password?
            </Link>
          </div>

          <button className="w-full h-10 bg-white text-black rounded-full font-semibold hover:opacity-90">
            Log in
          </button>

          <p className="text-center mt-6 text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
