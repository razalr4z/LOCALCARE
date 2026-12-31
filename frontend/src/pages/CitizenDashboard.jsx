import { Link } from 'react-router-dom';

function CitizenDashboard() {

    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <div className="dashboard">

            <h1>Citizen Dashboard</h1>

            <h2>Welcome, {user.name}</h2>

            <p>
                Report local problems and track your complaints.
            </p>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>Report an Issue</h3>
                    <p>Report road damage, water problems and more.</p>
                    <Link to="/citizen/report">Report Now</Link>
                </div>

                <div className="dashboard-card">
                    <h3>My Issues</h3>
                    <p>View and track your reported complaints.</p>
                    <Link to="/citizen/my-issues">View Issues</Link>
                </div>

                <div className="dashboard-card">
                    <h3>Announcements</h3>
                    <p>View the latest Panchayat announcements.</p>
                    <Link to="/announcements">View Announcements</Link>
                </div>

            </div>

        </div>
    );
}

export default CitizenDashboard;