
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

import CitizenDashboard from './pages/CitizenDashboard';
import AdminDashboard from './pages/AdminDashboard';
import WardMemberDashboard from './pages/WardMemberDashboard';

import ReportIssue from './pages/ReportIssue';
import MyIssues from './pages/MyIssues';
import AdminIssues from './pages/AdminIssues';
import WardIssues from './pages/WardIssues';
import Announcements from './pages/Announcements';

import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                {/* Public routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Announcements-All roles */}
                <Route element={
                    <ProtectedRoute allowedRoles={['citizen', 'admin', 'wardMember']} />
                }>
                    <Route path="/announcements" element={<Announcements />} />
                </Route>

                {/* Citizen routes */}
                <Route element={<ProtectedRoute allowedRoles={['citizen']} />}>
                    <Route path="/citizen" element={<CitizenDashboard />} />
                    <Route path="/citizen/report" element={<ReportIssue />} />
                    <Route path="/citizen/my-issues" element={<MyIssues />} />
                </Route>

                {/* Admin routes */}
                <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/issues" element={<AdminIssues />} />
                </Route>

                {/* Ward memberroutes */}
                <Route element={<ProtectedRoute allowedRoles={['wardMember']} />}>
                    <Route path="/ward-member" element={<WardMemberDashboard />} />
                    <Route path="/ward-member/issues" element={<WardIssues />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
