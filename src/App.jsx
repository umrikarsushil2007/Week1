import { useState } from "react";
import "./App.css";
import ProfileCard from "./ProfileCard.jsx";
import StatusPanel from "./StatusPanel.jsx";

function App() {
  const [user, setUser] = useState({
    name: "Umrikar Sushil Amit",
    id: "2500030941",
    role: "Frontend Developer",
    status: "Offline",
  });

  const toggleStatus = () => {
    setUser((prevUser) => ({
      ...prevUser,
      status: prevUser.status === "Online" ? "Offline" : "Online",
    }));
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Profile Dashboard</h1>

        <ProfileCard
          name={user.name}
          id={user.id}
          role={user.role}
          status={user.status}
        />

        <StatusPanel
          status={user.status}
          onToggleStatus={toggleStatus}
        />

        <footer className="footer">
          © Umrikar Sushil Amit – 2500030941
        </footer>
      </div>
    </div>
  );
}

export default App;
