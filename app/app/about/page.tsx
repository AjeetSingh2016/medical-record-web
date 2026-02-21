import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            About Our Medical Record App
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            A secure and simple way to manage your health records digitally.
            Built to keep families organized, informed, and in control.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
          <div>
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We aim to simplify health management by giving individuals and
              families a centralized place to store diagnoses, prescriptions,
              reports, and medical history securely.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Why We Built This
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Medical records are often scattered across hospitals, papers,
              and messages. Our app ensures everything stays organized,
              accessible, and safe — whenever you need it.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-2xl font-semibold text-center text-gray-900 mb-10">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition">
              <h3 className="font-semibold text-blue-600 mb-2">
                Secure Storage
              </h3>
              <p className="text-gray-600 text-sm">
                End-to-end secure document storage powered by modern cloud
                infrastructure.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition">
              <h3 className="font-semibold text-blue-600 mb-2">
                Family Profiles
              </h3>
              <p className="text-gray-600 text-sm">
                Manage medical records for multiple family members from a
                single dashboard.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition">
              <h3 className="font-semibold text-blue-600 mb-2">
                Easy Access
              </h3>
              <p className="text-gray-600 text-sm">
                Access your health data anytime, anywhere — right when you
                need it.
              </p>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="bg-blue-600 text-white rounded-2xl p-10 text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Your Data. Fully Protected.
          </h2>
          <p className="max-w-2xl mx-auto text-blue-100">
            We prioritize privacy and data security. Your medical information
            is encrypted and accessible only to you.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Page;