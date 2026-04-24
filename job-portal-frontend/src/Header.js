import React from "react";

function Header({ user, onLogout }) {
  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "15px 30px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      marginBottom: "30px"
    }}>
      <div>
        <h1 style={{ 
          margin: "0", 
          fontSize: "28px",
          fontWeight: "bold",
          letterSpacing: "1px"
        }}>
          Rojgar
        </h1>
        <p style={{ 
          margin: "5px 0 0 0", 
          fontSize: "12px",
          color: "#bdc3c7" 
        }}>
          Your Gateway to Opportunities
        </p>
      </div>
      {user && (
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: "0", fontSize: "14px" }}>Welcome, <strong>{user.name}</strong></p>
          <p style={{ margin: "5px 0 0 0", fontSize: "12px", color: "#bdc3c7" }}>
            {user.role === "JOB_SEEKER" ? "Job Seeker" : "Employer"}
          </p>
          {onLogout && (
            <button
              onClick={onLogout}
              style={{
                marginTop: "10px",
                padding: "8px 16px",
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "bold"
              }}
            >
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;
