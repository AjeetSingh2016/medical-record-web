/* eslint-disable react/no-unescaped-entities */
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-sm border">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Privacy Policy
          </h1>
          <p className="mt-3 text-gray-500 text-sm">
            Last Updated: February 21, 2026
          </p>
        </div>

        <div className="space-y-6 text-gray-700 text-sm leading-relaxed">

          <p>
            MediVault ("we," "our," or "us") is committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, disclose, and safeguard
            your information when you use the MediVault mobile application ("App").
          </p>

          <p>
            By using MediVault, you agree to the collection and use of information
            in accordance with this policy.
          </p>

          {/* === IMPORTANT MEDICAL DISCLAIMER === */}
          <div className="my-8 p-6 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg">
            <p className="font-semibold text-amber-800 text-base mb-3">
              Important Medical Disclaimer
            </p>
            <p className="text-gray-800 leading-relaxed">
              <strong>This app is for record keeping only.</strong> It is <strong>not</strong> a substitute for professional medical advice, diagnosis, or treatment. 
              Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. 
              Never disregard professional medical advice or delay in seeking it because of something you have read or stored in this application.
            </p>
            <p className="mt-4 text-gray-700 italic">
              MediVault does not provide medical advice, and we do not claim any diagnostic accuracy.
            </p>
          </div>

          {/* 1 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            1. Information We Collect
          </h2>

          <h3 className="font-semibold pt-4">1.1 Information You Provide Directly</h3>

          <p className="font-medium">Account Information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number (optional)</li>
            <li>Date of birth (optional)</li>
            <li>Gender (optional)</li>
            <li>Blood group (optional)</li>
            <li>Profile photo (if using Google Sign-In)</li>
          </ul>

          <p className="font-medium pt-4">Health Information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Medical diagnoses and conditions</li>
            <li>Doctor visit records and appointment details</li>
            <li>Test results and laboratory reports</li>
            <li>Medical documents (PDFs, images)</li>
            <li>Hospital and doctor names</li>
            <li>Prescription information</li>
            <li>Health notes and summaries</li>
          </ul>

          <p className="font-medium pt-4">Family Member Information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Names and relationships of family members</li>
            <li>Health information for family members (with your authorization)</li>
            <li>Demographic information for family members</li>
          </ul>

          <h3 className="font-semibold pt-6">1.2 Information Collected Automatically</h3>

          <ul className="list-disc pl-6 space-y-2">
            <li>Device type and model</li>
            <li>Operating system and version</li>
            <li>Unique device identifiers</li>
            <li>Mobile network information</li>
            <li>App features used</li>
            <li>Time and date of access</li>
            <li>Session duration</li>
            <li>Error logs and crash reports</li>
            <li>Google OAuth tokens (if using Google Sign-In)</li>
            <li>Authentication session data</li>
            <li>Login timestamps</li>
          </ul>

          <h3 className="font-semibold pt-6">1.3 Information We Do NOT Collect</h3>

          <ul className="list-disc pl-6 space-y-2">
            <li>We do NOT collect your location data</li>
            <li>We do NOT access your contacts without permission</li>
            <li>We do NOT track your browsing history outside the App</li>
            <li>We do NOT collect biometric data</li>
            <li>We do NOT record audio or video without explicit permission</li>
          </ul>

          {/* 2 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            2. How We Use Your Information
          </h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Create and manage your account</li>
            <li>Store and organize your health records</li>
            <li>Enable family member management features</li>
            <li>Sync data across your devices</li>
            <li>Provide customer support</li>
            <li>Improve features and fix technical issues</li>
            <li>Detect and prevent fraud</li>
            <li>Enforce our Terms and Conditions</li>
          </ul>

          <h3 className="font-semibold pt-6">What We Do NOT Do With Your Data</h3>

          <ul className="list-disc pl-6 space-y-2">
            <li>We do NOT sell your personal or health information</li>
            <li>We do NOT use your health data for advertising</li>
            <li>We do NOT share your data for third-party marketing</li>
            <li>We do NOT train AI models on your health data</li>
          </ul>

          {/* 3 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            3. How We Share Your Information
          </h2>

          <p>
            We do not sell your personal information or health data.
          </p>

          <p className="font-medium pt-4">Service Providers:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Supabase</strong> – Secure database and authentication provider
            </li>
            <li>
              <strong>Google Sign-In</strong> – Authentication (if chosen by user)
            </li>
          </ul>

          <p>
            We may disclose information if required by law or to protect our rights and users.
          </p>

          {/* 4 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            4. Data Security
          </h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Encryption in transit using TLS/SSL</li>
            <li>Encrypted data storage</li>
            <li>Secure authentication protocols</li>
            <li>Role-based access controls</li>
          </ul>

          <p className="pt-4">
            No system is 100% secure. While we implement strong protections, absolute security cannot be guaranteed.
          </p>

          {/* 5 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            5. Your Data Rights
          </h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Access and download your data</li>
            <li>Correct or update your information</li>
            <li>Delete individual records</li>
            <li>Request complete account deletion</li>
            <li>Export your health data in common formats</li>
          </ul>

          <p className="pt-4">
            To exercise these rights, contact: <strong>2016appsingh@gmail.com</strong>
          </p>

          {/* 6 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            6. Data Retention
          </h2>

          <p>
            We retain your data while your account is active. Upon account deletion,
            your personal and health data will be permanently deleted within 30 days,
            unless required by law to retain certain information.
          </p>

          {/* 7 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            7. Children's Privacy
          </h2>

          <p>
            MediVault is not intended for individuals under 18 years of age.
            We do not knowingly collect information from minors.
          </p>

          {/* 8 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            8. International Data Transfers
          </h2>

          <p>
            Your data may be stored on secure cloud servers. If accessed outside India,
            your data may be transferred internationally with appropriate safeguards.
          </p>

          {/* 9 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            9. Cookies and Tracking Technologies
          </h2>

          <p>
            We use session tokens essential for App functionality and optional analytics
            for performance monitoring.
          </p>

          {/* 10 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            10. Changes to This Privacy Policy
          </h2>

          <p>
            We may update this Privacy Policy periodically. Continued use of the App
            after updates indicates acceptance.
          </p>

          {/* 11 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            11. Contact Us
          </h2>

          <p>Email: 2016appsingh@gmail.com</p>

          {/* 12 */}
          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            12. Consent
          </h2>

          <p>
            By using MediVault, you acknowledge that you have read and understood this
            Privacy Policy and consent to the collection, use, and disclosure of your
            information as described herein.
          </p>

          {/* Repeat disclaimer for reinforcement */}
          <div className="mt-8 p-5 bg-gray-50 border border-gray-200 rounded-lg text-sm">
            <p className="font-medium text-gray-800">
              Reminder: This application is strictly for personal health record keeping. 
              It does not provide medical advice, diagnosis, or treatment recommendations.
            </p>
          </div>

          <p className="pt-6 font-medium">
            Your privacy matters to us. We are committed to protecting your health information and maintaining transparency.
          </p>

        </div>
      </div>
    </div>
  );
};

export default Page;