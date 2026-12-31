import { Link } from 'react-router-dom';

function AdminDashboard() {

    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <div className="dashboard">

            <h1>Admin Dashboard</h1>

            <h2>Welcome, {user.name}</h2>

            <p>Manage Panchayat complaints and monitor community activities.</p>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>Manage Issues</h3>
                    <p>View all reported issues and update their status.</p>
                    <Link to="/admin/issues">Manage Issues</Link>
                </div>

                <div className="dashboard-card">
                    <h3>Ward Members</h3>
                    <p>Add and manage Panchayat ward members.</p>
                    <Link to="/admin/ward-members">Manage Members</Link>
                </div>

                <div className="dashboard-card">
                    <h3>Announcements</h3>
                    <p>Publish important Panchayat announcements.</p>
                    <Link to="/announcements">View Announcements</Link>
                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;