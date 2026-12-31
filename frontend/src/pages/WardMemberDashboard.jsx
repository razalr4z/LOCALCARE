import { Link } from 'react-router-dom';

function WardMemberDashboard() {

    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <div className="dashboard">

            <h1>Ward Member Dashboard</h1>

            <h2>Welcome, {user.name}</h2>

            <p>
                Manage complaints and monitor issues reported in your ward.
            </p>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>Ward Issues</h3>
                    <p>View complaints reported in your ward.</p>
                    <Link to="/ward-member/issues">View Issues</Link>
                </div>

                <div className="dashboard-card">
                    <h3>Update Issue Status</h3>
                    <p>Update the progress of reported complaints.</p>
                    <Link to="/ward-member/issues">Manage Issues</Link>
                </div>

                <div className="dashboard-card">
                    <h3>Announcements</h3>
                    <p>View important Panchayat announcements.</p>
                    <Link to="/announcements">View Announcements</Link>
                </div>

            </div>

        </div>
    );
}

export default WardMemberDashboard;