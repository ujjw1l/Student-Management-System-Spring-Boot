import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployerPanel({ jobId }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, [jobId]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:8080/api/applications/job/${jobId}`);
      setApplications(res.data);
    } catch (error) {
      console.error("Error fetching applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:8080/api/applications/${id}`, {
        status: status
      });
      alert(`Application ${status.toLowerCase()}!`);
      fetchApplications();
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Error updating application status");
    }
  };

  if (loading) {
    return <div style={{ padding: "10px", color: "#666" }}>Loading applications...</div>;
  }

  return (
    <div style={{ marginTop: "15px", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "5px" }}>
      <h4 style={{ margin: "0 0 15px 0", color: "#333" }}>
        📋 Applications ({applications.length})
      </h4>

      {applications.length === 0 ? (
        <p style={{ color: "#666", fontStyle: "italic" }}>No applications yet</p>
      ) : (
        applications.map(app => (
          <div key={app.id} style={{
            border: "1px solid #dee2e6",
            borderRadius: "8px",
            margin: "10px 0",
            padding: "15px",
            backgroundColor: "white"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <div>
                <h5 style={{ margin: "0", color: "#333" }}>{app.user?.name}</h5>
                <p style={{ margin: "5px 0", color: "#666" }}>{app.user?.email}</p>
              </div>
              <span style={{
                padding: "4px 8px",
                borderRadius: "12px",
                fontSize: "12px",
                fontWeight: "bold",
                backgroundColor: 
                  app.status === "APPLIED" ? "#fff3cd" :
                  app.status === "SHORTLISTED" ? "#d1ecf1" :
                  app.status === "REJECTED" ? "#f8d7da" : "#e2e3e5",
                color: 
                  app.status === "APPLIED" ? "#856404" :
                  app.status === "SHORTLISTED" ? "#0c5460" :
                  app.status === "REJECTED" ? "#721c24" : "#383d41"
              }}>
                {app.status}
              </span>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => updateStatus(app.id, "SHORTLISTED")}
                disabled={app.status === "SHORTLISTED"}
                style={{
                  padding: "6px 12px",
                  backgroundColor: app.status === "SHORTLISTED" ? "#6c757d" : "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: app.status === "SHORTLISTED" ? "not-allowed" : "pointer",
                  fontSize: "14px"
                }}
              >
                ✓ Shortlist
              </button>

              <button
                onClick={() => updateStatus(app.id, "REJECTED")}
                disabled={app.status === "REJECTED"}
                style={{
                  padding: "6px 12px",
                  backgroundColor: app.status === "REJECTED" ? "#6c757d" : "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: app.status === "REJECTED" ? "not-allowed" : "pointer",
                  fontSize: "14px"
                }}
              >
                ✗ Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default EmployerPanel;