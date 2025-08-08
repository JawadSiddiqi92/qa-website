"use client";

import React, { useState, useEffect } from "react";

// Simple Toast component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed bottom-4 right-4 px-4 py-2 rounded shadow-lg z-50
        ${type === "success" ? "bg-green-600" : "bg-red-600"} text-white`}
    >
      {message}
    </div>
  );
};

const ContactUsModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    notes: "",
    source: "contact",
  });

  const [status, setStatus] = useState(""); // loading, success, error
  const [toast, setToast] = useState(null); // { message, type }

  // Reset form state when modal is opened
  useEffect(() => {
    if (isOpen) {
      setStatus("");
      setToast(null);
      setFormData({
        name: "",
        email: "",
        country: "",
        notes: "",
        source: "contact",
      });
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/submit-demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setToast({ message: "Message sent successfully!", type: "success" });
        setFormData({
          name: "",
          email: "",
          country: "",
          notes: "",
          source: "contact",
        });
        onClose();
      } else {
        setStatus("error");
        setToast({ message: "Error submitting form.", type: "error" });
      }
    } catch (error) {
      console.error("Submit error:", error);
      setStatus("error");
      setToast({ message: "Network error occurred.", type: "error" });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="bg-[#1b1b1b] text-white p-8 rounded-lg max-w-md w-full shadow-lg">
          <h2 className="text-xl font-bold mb-4">Contact Us</h2>
          <p className="mb-4 text-gray-300">
            Please fill out the form below and our team will get back to you to discuss your project and quote accordingly.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-1">Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-600 p-2 rounded bg-[#2a2a2a] text-white"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-600 p-2 rounded bg-[#2a2a2a] text-white"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Country:</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
                className="w-full border border-gray-600 p-2 rounded bg-[#2a2a2a] text-white"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Notes:</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                className="w-full border border-gray-600 p-2 rounded bg-[#2a2a2a] text-white"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={status === "loading"}
                className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded"
              >
                {status === "loading" ? "Sending..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Toast Message */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

export default ContactUsModal;
