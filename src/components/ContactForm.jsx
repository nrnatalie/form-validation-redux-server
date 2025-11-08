import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  submitFormStart,
  submitFormSuccess,
  submitFormFailure,
} from "../redux/formSlice";

const schema = yup
  .object({
    name: yup.string().required("Name is required").min(2, "Too short"),
    email: yup.string().email("Invalid email").required("Email is required"),
    message: yup.string().required("Message is required").min(5, "Too short"),
  })
  .required();

function ContactForm() {
  const dispatch = useDispatch();
  const { data, isLoading, error } = useSelector((state) => state.form);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (formData) => {
    dispatch(submitFormStart());

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) throw new Error("Failed to submit form");

      const result = await response.json();
      dispatch(submitFormSuccess(result));
      alert("Form submitted successfully!");
    } catch (err) {
      dispatch(submitFormFailure(err.message));
      alert("Error submitting form");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto p-6 bg-white rounded shadow-md"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Contact Us</h2>
      <label className="block mb-2 font-semibold">Name</label>
      <input
        {...register("name")}
        className="w-full p-2 mb-2 border rounded"
        placeholder="Your name"
      />

      <p className="text-red-500 mb-2">{errors.name?.message}</p>

      <label className="block mb-2 font-semibold">Email</label>
      <input
        {...register("email")}
        className="w-full p-2 mb-2 border rounded"
        placeholder="Your email"
      />

      <label className="block mb-2 font-semibold">Message</label>
      <textarea
        {...register("message")}
        className="w-full p-2 mb-2 border rounded"
        placeholder="Your message"
      />
      <p className="text-red-500 mb-2">{errors.message?.message}</p>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
        disabled={isLoading}
      >
        {isLoading ? "Submitting..." : "Submit"}
      </button>

      {error && <p className="text-red-500 mt-2">{error}</p>}
      {data && (
        <div className="mt-4 p-4 border-t bg-gray-100 rounded">
          <h3 className="font-semibold">Saved in Redux & sent to server:</h3>
          <pre className="text-sm mt-2">{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </form>
  );
}

export default ContactForm;
