import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authSlice";
import { Button, Input, Logo } from "./index";
import { useDispatch } from "react-redux";
import authService from "../appwriter/auth";
import { useForm } from "react-hook-form";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState("");

  const create = async (data) => {
    setError("");
    try {
      
      const result = await authService.createAccount(data);
      if (result?.user?.$id) {
        
        dispatch(authLogin({ userData: result.user }));
        console.log("Signup success - dispatched user:", result.user); 
        navigate("/");
      } else {
        throw new Error("Signup failed: Invalid response");
      }
    } catch (error) {
      console.error("Signup error:", error);
      setError(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 px-4">
      <div className="mx-auto w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
        <div className="mb-6 flex justify-center">
          <span className="inline-block w-24">
            <Logo width="100%" />
          </span>
        </div>

        <h2 className="text-center text-3xl font-bold text-gray-800">
          Sign up to create account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Log In
          </Link>
        </p>

        {error && (
          <p className="text-red-500 mt-4 text-center text-sm font-medium bg-red-50 py-2 rounded-md">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit(create)} className="mt-6 space-y-5">
          <Input
            label="Name"
            placeholder="Enter your name"
            className="w-full"
            {...register("name", { required: true })}
          />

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
            label="Password"
            type="password"
            placeholder="Enter your password"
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
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Signup;