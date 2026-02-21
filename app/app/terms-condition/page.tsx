/* eslint-disable react/no-unescaped-entities */
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-sm border">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-gray-500 text-sm">
            Last Updated: February 21, 2026
          </p>
        </div>

        <div className="space-y-6 text-gray-700 text-sm leading-relaxed">

          <p>
            Welcome to MediVault. These Terms and Conditions ("Terms") govern your use of the MediVault mobile application ("App") and related services ("Services"). By accessing or using MediVault, you agree to be bound by these Terms.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            1. Acceptance of Terms
          </h2>

          <p>
            By creating an account and using MediVault, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, please do not use the App.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            2. Description of Service
          </h2>

          <p>
            MediVault is a personal health record management application that allows users to:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>Store and organize medical records, prescriptions, test results, and health documents</li>
            <li>Track doctor visits, diagnoses, and medical appointments</li>
            <li>Manage health information for family members</li>
            <li>Access health records securely across devices</li>
          </ul>

          <p>
            MediVault is <strong>not a medical service</strong> and does not provide medical advice, diagnosis, or treatment.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            3. User Accounts
          </h2>

          <h3 className="font-semibold pt-4">3.1 Account Creation</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>You must be at least 18 years old to create an account</li>
            <li>You must provide accurate and complete information</li>
            <li>You are responsible for maintaining the confidentiality of your account credentials</li>
            <li>You are responsible for all activities that occur under your account</li>
          </ul>

          <h3 className="font-semibold pt-4">3.2 Account Security</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>You must notify us immediately of any unauthorized access to your account</li>
            <li>We are not liable for any loss or damage arising from unauthorized account access</li>
            <li>You may not share your account with others</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            4. User Content and Data
          </h2>

          <h3 className="font-semibold pt-4">4.1 Your Health Data</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>You retain all ownership rights to the health information you store in MediVault</li>
            <li>You grant us a limited license to store, process, and display your data solely to provide the Services</li>
            <li>We will not sell, rent, or share your health data with third parties without your consent, except as required by law</li>
          </ul>

          <h3 className="font-semibold pt-4">4.2 Data Accuracy</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>You are responsible for the accuracy and completeness of all information you enter</li>
            <li>MediVault is not responsible for errors, omissions, or inaccuracies in user-provided data</li>
            <li>We do not verify the medical accuracy of information you upload</li>
          </ul>

          <h3 className="font-semibold pt-4">4.3 Family Member Data</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>When adding family members, you represent that you have the legal authority to manage their health information</li>
            <li>You are responsible for obtaining necessary consents from family members</li>
            <li>You must comply with applicable privacy laws when managing others' health information</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            5. Prohibited Uses
          </h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Use the App for any illegal purpose or in violation of any laws</li>
            <li>Upload false, misleading, or fraudulent information</li>
            <li>Attempt to gain unauthorized access to our systems or other users' accounts</li>
            <li>Use the App to transmit viruses, malware, or other harmful code</li>
            <li>Reverse engineer, decompile, or disassemble the App</li>
            <li>Use automated systems (bots, scrapers) to access the App</li>
            <li>Impersonate another person or entity</li>
            <li>Violate any applicable healthcare privacy regulations</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            6. Medical Disclaimer
          </h2>

          <p>
            MediVault is <strong>not a substitute for professional medical advice, diagnosis, or treatment.</strong> The App is designed for organizational and informational purposes only.
          </p>

          <p>
            <strong>DO NOT use MediVault for medical emergencies.</strong> If you have a medical emergency, contact your local emergency services immediately.
          </p>

          <p>
            MediVault does not replace the relationship between you and your healthcare providers. Always consult qualified healthcare professionals for medical decisions.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            7. Data Storage and Security
          </h2>

          <p>
            Your data is stored securely on cloud servers provided by Supabase. We implement industry-standard security measures to protect your information.
          </p>

          <p>
            While we take reasonable measures to back up data, we are not responsible for data loss. We recommend maintaining your own copies of important medical records.
          </p>

          <p>
            We retain your data for as long as your account is active. You may request account deletion at any time by contacting us. Upon account deletion, your data will be permanently deleted within a reasonable time period.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            8. Intellectual Property
          </h2>

          <p>
            The App, including all software, design, text, graphics, and other content (excluding your personal data), is owned by Code Sphere and protected by copyright and intellectual property laws.
          </p>

          <p>
            We grant you a limited, non-exclusive, non-transferable license to use the App for personal, non-commercial purposes.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            9. Third-Party Services
          </h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Google Sign-In (subject to Google's Terms of Service)</li>
            <li>Supabase (subject to Supabase's Terms of Service)</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            10. Fees and Payment
          </h2>

          <p>
            MediVault is currently free to use. We reserve the right to introduce paid features or subscription plans in the future with prior notice.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            11. Modifications to Terms
          </h2>

          <p>
            We may update these Terms from time to time. Continued use of the App after changes constitutes acceptance of the new Terms.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            12. Termination
          </h2>

          <p>
            You may terminate your account at any time. We may suspend or terminate your account if you violate these Terms or engage in fraudulent or illegal activity.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            13. Limitation of Liability
          </h2>

          <p>
            MediVault is provided "AS IS" without warranties of any kind. We are not liable for indirect or consequential damages. Our total liability shall not exceed the amount you paid us in the past 12 months (currently ₹0).
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            14. Indemnification
          </h2>

          <p>
            You agree to indemnify and hold Code Sphere harmless from any claims arising from your use of the App or violation of these Terms.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            15. Governing Law and Disputes
          </h2>

          <p>
            These Terms are governed by the laws of India. Any disputes shall be resolved through negotiation, mediation, or appropriate legal proceedings in India.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            16. Privacy
          </h2>

          <p>
            Your use of MediVault is also governed by our Privacy Policy.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            17. Children's Privacy
          </h2>

          <p>
            MediVault is not intended for individuals under 18 years of age.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            18. International Users
          </h2>

          <p>
            If you access the App from outside India, you are responsible for compliance with local laws.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            19. Severability
          </h2>

          <p>
            If any provision of these Terms is found unenforceable, the remaining provisions remain in effect.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            20. Entire Agreement
          </h2>

          <p>
            These Terms, together with our Privacy Policy, constitute the entire agreement between you and MediVault.
          </p>

          <h2 className="text-lg font-semibold text-gray-900 pt-6">
            21. Contact Us
          </h2>

          <p>Email: 2016appsingh@gmail.com</p>

          <p className="pt-6 font-medium">
            By using MediVault, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
          </p>

        </div>
      </div>
    </div>
  );
};

export default Page;