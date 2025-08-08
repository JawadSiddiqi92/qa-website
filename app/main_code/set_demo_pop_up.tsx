import React, { useState } from "react";

const SetDemoPopUp = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    notes: "",
    source: "demo",
  });

  const [status, setStatus] = useState("");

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

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          country: "",
          notes: "",
          source: "demo",
        });
        onClose(); // optional: auto-close popup
      } else {
        setStatus("error");
        console.error(data.error);
      }
    } catch (error) {
      console.error("Submit error:", error);
      setStatus("error");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-[#1b1b1b] text-white p-8 rounded-lg max-w-md w-full shadow-lg">
        <h2 className="text-xl font-bold mb-4">Thank you for setting a demo</h2>
        <p className="mb-4 text-gray-300">
          We will perform an exploratory testing on your website / application and will provide feedback within a week. Please provide the following details in the form below:
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-1">Name of the Company or User:</label>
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
            <label className="block text-gray-300 mb-1">Email Address:</label>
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
              className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Submitting..." : "Submit"}
            </button>
          </div>

          {status === "success" && (
            <p className="text-green-400 mt-2">Demo request sent successfully!</p>
          )}
          {status === "error" && (
            <p className="text-red-400 mt-2">There was an error submitting the form.</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default SetDemoPopUp;
