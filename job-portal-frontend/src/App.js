import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import EmployerPanel from "./EmployerPanel";
import Login from "./Login";
import Register from "./Register";
import AddJob from "./AddJob";
import SavedJobs from "./SavedJobs";

function App() {
  const [jobs, setJobs] = useState([]);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchJobs();
      fetchAppliedJobs();
      if (user.role === "JOB_SEEKER") {
        fetchSavedJobs();
      }
    }
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.log("Error fetching jobs:", err);
      alert("Failed to load jobs. Please check if the backend is running.");
    }
  };

  const fetchAppliedJobs = async () => {
    if (!user) return;
    try {
      const res = await axios.get(`http://localhost:8080/api/applications?userId=${user.id}`);
      setAppliedJobs(res.data.map(app => app.jobId));
    } catch (err) {
      console.log("Error fetching applied jobs:", err);
    }
  };

  const fetchSavedJobs = async () => {
    if (!user) return;
    try {
      const res = await axios.get(`http://localhost:8080/api/saved-jobs/${user.id}`);
      const savedIds = res.data.map(item => item.jobId);
      setSavedJobs(savedIds);
    } catch (err) {
      console.log("Error fetching saved jobs:", err);
    }
  };

  const applyJob = async (jobId) => {
    if (!user) return;
    
    setLoading(true);
    try {
      await axios.post("http://localhost:8080/api/applications", {
        userId: user.id,
        jobId: jobId
      });
      alert("Applied successfully!");
      setAppliedJobs([...appliedJobs, jobId]);
    } catch (err) {
      const message = err.response?.data?.message || 
                     err.response?.data || 
                     "Error applying to job";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  const saveJob = async (jobId) => {
    if (!user) return;

    setLoading(true);
    try {
      await axios.post("http://localhost:8080/api/saved-jobs", {
        userId: user.id,
        jobId: jobId
      });
      alert("Job saved!");
      setSavedJobs([...savedJobs, jobId]);
    } catch (err) {
      const message = err.response?.data?.message || 
                     err.response?.data || 
                     "Error saving job";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  const deleteJob = async (jobId) => {
    setLoading(true);
    try {
      await axios.delete(`http://localhost:8080/api/jobs/${jobId}`);
      alert("Job deleted!");
      fetchJobs();
    } catch (err) {
      alert("Error deleting job");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setShowRegister(false);
  };

  // Show login/register if not logged in
  if (!user) {
    return showRegister ? 
      <Register setUser={setUser} setShowRegister={setShowRegister} /> : 
      <Login setUser={setUser} setShowRegister={setShowRegister} />;
  }

  return (
    <div style={{ 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f8f9fa",
      minHeight: "100vh"
    }}>
      <Header user={user} onLogout={logout} />
      <div style={{
        maxWidth: "1200px", 
        margin: "0 auto", 
        padding: "20px"
      }}>
        {/* Add Job Section (Employer only) */}
        {user.role === "EMPLOYER" && (
          <AddJob user={user} onJobAdded={fetchJobs} />
        )}

        {/* Saved Jobs Section (Job Seeker only) */}
        {user.role === "JOB_SEEKER" && (
          <SavedJobs user={user} />
        )}

        {/* Jobs List */}
        <div style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ marginTop: "0", color: "#333" }}>Available Jobs</h2>
          
          {jobs.length === 0 ? (
            <p style={{ textAlign: "center", color: "#666", padding: "40px" }}>
              No jobs available at the moment.
            </p>
          ) : (
            jobs.map(job => (
            <div key={job.id} style={{
              border: "1px solid #e9ecef",
              borderRadius: "8px",
              margin: "15px 0",
              padding: "20px",
              backgroundColor: "#fff",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
            }}>
              <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{job.title}</h3>
              <p style={{ margin: "5px 0", color: "#666" }}>{job.description}</p>
              <div style={{ display: "flex", gap: "20px", marginBottom: "15px" }}>
                <span style={{ fontWeight: "bold", color: "#007bff" }}>
                  📍 {job.location}
                </span>
                <span style={{ fontWeight: "bold", color: "#28a745" }}>
                  💰 ₹{job.salary}
                </span>
              </div>

              {/* Job Seeker Actions */}
              {user.role === "JOB_SEEKER" && (
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => applyJob(job.id)}
                    disabled={appliedJobs.includes(job.id) || loading}
                    style={{
                      padding: "10px 15px",
                      backgroundColor: appliedJobs.includes(job.id) ? "#6c757d" : "#007bff",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: appliedJobs.includes(job.id) || loading ? "not-allowed" : "pointer",
                      fontSize: "14px"
                    }}
                  >
                    {appliedJobs.includes(job.id) ? "✅ Applied" : "Apply Now"}
                  </button>

                  <button
                    onClick={() => saveJob(job.id)}
                    disabled={savedJobs.includes(job.id) || loading}
                    style={{
                      padding: "10px 15px",
                      backgroundColor: savedJobs.includes(job.id) ? "#6c757d" : "#ffc107",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: savedJobs.includes(job.id) || loading ? "not-allowed" : "pointer",
                      fontSize: "14px"
                    }}
                  >
                    {savedJobs.includes(job.id) ? "⭐ Saved" : "⭐ Save Job"}
                  </button>
                </div>
              )}

              {/* Employer Actions */}
              {user.role === "EMPLOYER" && (
                <div style={{ marginTop: "15px" }}>
                  <EmployerPanel jobId={job.id} />
                  <button
                    onClick={() => deleteJob(job.id)}
                    disabled={loading}
                    style={{
                      marginTop: "10px",
                      padding: "8px 12px",
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: loading ? "not-allowed" : "pointer",
                      fontSize: "14px"
                    }}
                  >
                    🗑️ Delete Job
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      </div>
    </div>
  );
}

export default App;