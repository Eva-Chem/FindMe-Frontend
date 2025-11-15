import { useState } from "react";

function Report() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    last_seen_location: "",
    description: "",
    image_url: ""
  });

  const [status, setStatus] = useState({
    loading: false,
    success: "",
    error: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setStatus({ loading: true, success: "", error: "" });

    try {
      const response = await fetch(
        "https://findme-backend-2.onrender.com/missing_persons",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit report");
      }

      setStatus({
        loading: false,
        success: "Report submitted successfully!",
        error: ""
      });

      setFormData({
        name: "",
        age: "",
        last_seen_location: "",
        description: "",
        image_url: ""
      });

    } catch (err) {
      setStatus({
        loading: false,
        success: "",
        error: err.message
      });
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Report a Missing Person</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Name */}
        <div>
          <label className="font-semibold">Full Name</label>
          <input
            type="text"
            name="name"
            className="w-full p-2 border rounded"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Age */}
        <div>
          <label className="font-semibold">Age</label>
          <input
            type="number"
            name="age"
            className="w-full p-2 border rounded"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        {/* Location */}
        <div>
          <label className="font-semibold">Last Seen Location</label>
          <input
            type="text"
            name="last_seen_location"
            className="w-full p-2 border rounded"
            value={formData.last_seen_location}
            onChange={handleChange}
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold">Description</label>
          <textarea
            name="description"
            rows="3"
            className="w-full p-2 border rounded"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="font-semibold">Image URL</label>
          <input
            type="text"
            name="image_url"
            className="w-full p-2 border rounded"
            value={formData.image_url}
            onChange={handleChange}
            placeholder="https://example.com/photo.jpg"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          disabled={status.loading}
        >
          {status.loading ? "Submitting..." : "Submit Report"}
        </button>
      </form>

      {/* Success/Error Messages */}
      {status.success && (
        <p className="mt-4 text-green-600">{status.success}</p>
      )}

      {status.error && (
        <p className="mt-4 text-red-600">{status.error}</p>
      )}
    </div>
  );
}

export default Report;
