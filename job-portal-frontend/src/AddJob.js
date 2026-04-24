import React, { useState } from "react";
import axios from "axios";

function AddJob({ user, onJobAdded }) {
  const [job, setJob] = useState({
    title: "",
    description: "",
    location: "",
    salary: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJob({ ...job, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!job.title.trim()) {
      newErrors.title = "Job title is required";
    }
    
    if (!job.description.trim()) {
      newErrors.description = "Job description is required";
    } else if (job.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }
    
    if (!job.location.trim()) {
      newErrors.location = "Location is required";
    }
    
    if (!job.salary || job.salary <= 0) {
      newErrors.salary = "Valid salary is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const createJob = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await axios.post("http://localhost:8080/api/jobs", {
        ...job,
        postedBy: user.id
      });
      alert("Job created successfully!");
      setJob({ title: "", description: "", location: "", salary: "" });
      if (onJobAdded) onJobAdded();
    } catch (error) {
      const message = error.response?.data?.message || 
                     error.response?.data || 
                     "Error creating job";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      createJob();
    }
  };

  return (
    <div style={{
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      marginBottom: "30px"
    }}>
      <h3 style={{ marginTop: "0", color: "#333" }}>Post a New Job</h3>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
        <div>
          <input
            name="title"
            type="text"
            placeholder="Job Title"
            value={job.title}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "16px",
              boxSizing: "border-box"
            }}
          />
          {errors.title && <span style={{ color: "red", fontSize: "14px" }}>{errors.title}</span>}
        </div>

        <div>
          <input
            name="location"
            type="text"
            placeholder="Location"
            value={job.location}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "16px",
              boxSizing: "border-box"
            }}
          />
          {errors.location && <span style={{ color: "red", fontSize: "14px" }}>{errors.location}</span>}
        </div>
      </div>

      <div style={{ marginTop: "15px" }}>
        <textarea
          name="description"
          placeholder="Job Description"
          value={job.description}
          onChange={handleChange}
          rows="4"
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            fontSize: "16px",
            boxSizing: "border-box",
            resize: "vertical"
          }}
        />
        {errors.description && <span style={{ color: "red", fontSize: "14px" }}>{errors.description}</span>}
      </div>

      <div style={{ marginTop: "15px" }}>
        <input
          name="salary"
          type="number"
          placeholder="Salary (₹)"
          value={job.salary}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            fontSize: "16px",
            boxSizing: "border-box"
          }}
        />
        {errors.salary && <span style={{ color: "red", fontSize: "14px" }}>{errors.salary}</span>}
      </div>

      <button
        onClick={createJob}
        disabled={loading}
        style={{
          marginTop: "20px",
          width: "100%",
          padding: "12px",
          backgroundColor: loading ? "#ccc" : "#28a745",
          color: "white",
          border: "none",
          borderRadius: "5px",
          fontSize: "16px",
          cursor: loading ? "not-allowed" : "pointer"
        }}
      >
        {loading ? "Creating Job..." : "📝 Post Job"}
      </button>
    </div>
  );
}

export default AddJob;