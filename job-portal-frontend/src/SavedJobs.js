import React, { useEffect, useState } from "react";
import axios from "axios";

function SavedJobs({ user }) {
  const [savedJobs, setSavedJobs] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedJobs();
  }, [user.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchSavedJobs = async () => {
    try {
      setLoading(true);
      // Get saved job IDs
      const savedRes = await axios.get(`http://localhost:8080/api/saved-jobs/${user.id}`);
      const savedIds = savedRes.data.map(item => item.jobId);
      
      if (savedIds.length === 0) {
        setJobs([]);
        setLoading(false);
        return;
      }

      // Get all jobs and filter to saved ones
      const jobsRes = await axios.get("http://localhost:8080/api/jobs");
      const savedJobDetails = jobsRes.data.filter(job => savedIds.includes(job.id));
      
      setJobs(savedJobDetails);
    } catch (error) {
      console.error("Error fetching saved jobs:", error);
      alert("Error loading saved jobs");
    } finally {
      setLoading(false);
    }
  };

  const removeSavedJob = async (jobId) => {
    try {
      // Find the saved job entry to delete
      const savedRes = await axios.get(`http://localhost:8080/api/saved-jobs/${user.id}`);
      const savedEntry = savedRes.data.find(item => item.jobId === jobId);
      
      if (savedEntry) {
        await axios.delete(`http://localhost:8080/api/saved-jobs/${savedEntry.id}`);
        setJobs(jobs.filter(job => job.id !== jobId));
        alert("Job removed from saved list");
      }
    } catch (error) {
      console.error("Error removing saved job:", error);
      alert("Error removing saved job");
    }
  };

  if (loading) {
    return <div>Loading saved jobs...</div>;
  }

  return (
    <div style={{ marginBottom: "30px", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h3>Your Saved Jobs</h3>

      {jobs.length === 0 ? (
        <p>You haven't saved any jobs yet.</p>
      ) : (
        jobs.map(job => (
          <div key={job.id} style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            margin: "10px 0",
            padding: "15px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}>
            <h4>{job.title}</h4>
            <p>{job.description}</p>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Salary:</strong> ₹{job.salary}</p>
            <button
              onClick={() => removeSavedJob(job.id)}
              style={{
                padding: "8px 12px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                marginTop: "10px"
              }}
            >
              Remove from Saved
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default SavedJobs;