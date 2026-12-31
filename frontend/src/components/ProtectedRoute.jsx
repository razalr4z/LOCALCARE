import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({ allowedRoles }) {

    const token = localStorage.getItem('accessToken');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!token || !user) {
        return <Navigate to="/login" />;
    }

    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/" />;
    }

    return <Outlet />;
}

export default ProtectedRoute;