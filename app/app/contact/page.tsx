"use client";

import React, { useState } from "react";

const Page = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    issue: "",
    otherIssue: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const finalIssue =
      form.issue === "Other" ? form.otherIssue : form.issue;

    if (
      !form.name ||
      !form.email ||
      !form.issue ||
      !form.description ||
      (form.issue === "Other" && !form.otherIssue)
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const subject = encodeURIComponent(
      `MediVault Support: ${finalIssue}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}
Email: ${form.email}
Issue Type: ${finalIssue}

Description:
${form.description}`
    );

    window.location.href = `mailto:2016appsingh@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-sm border">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Contact Support
          </h1>
          <p className="mt-3 text-gray-500 text-sm">
            Submit your request and we’ll assist you as soon as possible.
          </p>
        </div>

        <div className="space-y-6">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Issue Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Request Type
            </label>
            <select
              name="issue"
              value={form.issue}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            >
              <option value="">Select request type</option>
              <option value="Account Deletion Request">
                Account Deletion Request
              </option>
              <option value="Data Deletion Request">
                Data Deletion Request
              </option>
              <option value="Data Access / Download Request">
                Data Access / Download Request
              </option>
              <option value="Data Correction Request">
                Data Correction Request
              </option>
              <option value="Report a Bug">
                Report a Bug
              </option>
              <option value="Feature Request">
                Feature Request
              </option>
              <option value="Other">
                Other
              </option>
            </select>
          </div>

          {/* Conditional Other Field */}
          {form.issue === "Other" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Please Specify
              </label>
              <input
                type="text"
                name="otherIssue"
                value={form.otherIssue}
                onChange={handleChange}
                placeholder="Enter your request type text-black"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Provide details about your request..."
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            />
          </div>

          {/* Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Continue
          </button>

        </div>
      </div>
    </div>
  );
};

export default Page;