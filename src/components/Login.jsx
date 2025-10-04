import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authSlice";
import { Button, Input, Logo } from "./index";
import { useDispatch, useSelector } from "react-redux"; 
import authService from "../appwriter/auth";
import { useForm } from "react-hook-form";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState("");
  const authState = useSelector((state) => state.auth); 

  const login = async (data) => {
    setError("");
    try {
      console.log("Login attempt with data:", data);
      const result = await authService.login(data);
      console.log("authService.login result:", result);
      const { user } = result || {};

      if (user?.$id) {
        const payload = { userData: user };
        console.log("About to dispatch payload:", payload);
        dispatch(authLogin(payload));

        

        console.log("Login success - navigating");
        navigate("/");
      } else {
        throw new Error("Invalid user response from server");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(error.message);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 px-4">
      <div className="mx-auto w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
        <div className="mb-6 flex justify-center">
          <span className="inline-block w-24">
            <Logo width="100%" />
          </span>
        </div>

        <h2 className="text-center text-3xl font-bold text-gray-800">
          Log in to your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Sign Up
          </Link>
        </p>

        {error && (
          <p className="text-red-500 mt-4 text-center text-sm font-medium bg-red-50 py-2 rounded-md">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit(login)} className="mt-6 space-y-5">
          <Input
            type="email"
            placeholder="Enter your email"
            label="Email"
            className="w-full"
            {...register("email", {
              required: true,
              validate: {
                matchPattern: (value) =>
                  /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                  "Email address must be a valid address",
              },
            })}
          />
          <Input
            type="password"
            placeholder="Enter your password"
            label="Password"
            className="w-full"
            {...register("password", {
              required: true,
              minLength: {
                value: 7,
                message: "Password must be at least 7 characters",
              },
            })}
          />

          <Button
            type="submit"
            className="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-md"
          >
            Log In
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;