import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

 return (
  <div className="modal modal-open">
    <div className="modal-box">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Link
          to="/login"
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        >
          ✕
        </Link>

        <h3 className="font-bold text-lg">Signup</h3>

        <input
          className="w-80 px-3 py-1 border rounded-md outline-none mt-3"
          placeholder="Full name"
          {...register("fullname", { required: true })}
        />

        <input
          className="w-80 px-3 py-1 border rounded-md outline-none mt-3"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          className="w-80 px-3 py-1 border rounded-md outline-none mt-3"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        <button className="bg-pink-500 text-white rounded-md px-3 py-1 mt-4 w-full">
          Signup
        </button>
      </form>
    </div>
  </div>
);
}
export default Signup;
