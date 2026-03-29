import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Navbar from "../components/Navbar";
import { FaUserGraduate, FaUniversity, FaEnvelope } from "react-icons/fa";

export default function Dashboard() {
  const { user } = useContext(UserContext);

  return (
    <>
      <Navbar />

      <div className="dashboard">

        {user ? (
          <>
            {/* Header */}
            <div className="dashboard-header">
              <h2>Welcome, {user.name} 👋</h2>
              <p>Your study abroad journey starts here</p>
            </div>

            {/* Info Card */}
            <div className="info-card">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Country:</strong> {user.country}</p>
            </div>

            {/* Cards */}
            <div className="dashboard-cards">

              <div className="card">
                <FaUserGraduate className="icon" />
                <h4>Application Status</h4>
                <p>In Progress</p>
              </div>

              <div className="card">
                <FaUniversity className="icon" />
                <h4>Saved Universities</h4>
                <p>0</p>
              </div>

              <div className="card">
                <FaEnvelope className="icon" />
                <h4>Messages</h4>
                <p>No new messages</p>
              </div>

            </div>
          </>
        ) : (
          <div className="empty">
            <h3>No Data Found</h3>
            <p>Please fill the enquiry form</p>
          </div>
        )}

      </div>
    </>
  );
}