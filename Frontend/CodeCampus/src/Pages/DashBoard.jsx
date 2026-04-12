import React from 'react';
import DashBoardOption from '../Components/DashBoardOption';
import './DashBoard.css'; // Change this to point to the new layout file

function DashBoard({ role }) {
  return (
    <div className="dashboard-container">
      <h1>Welcome to the Dashboard, {role}!</h1>
      
      <div className="options-grid">
        {role === 'Moderator' ? (
          <>
            <DashBoardOption text="Manage Challenges" />
            <DashBoardOption text="Manage Contests" />
          </>
        ) : (
          <>
            <DashBoardOption text="Join Contest" />
            <DashBoardOption text="View Submissions" />
          </>
        )}
      </div>
    </div>
  );
}

export default DashBoard;