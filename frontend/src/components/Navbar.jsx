import { Link, useNavigate } from 'react-router-dom';

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem('accessToken');
    const user = JSON.parse(localStorage.getItem('user'));

    const logout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header>
            <h2>LOCALCARE</h2>

            <nav>
                <Link to="/">Home</Link>

                {token && user && (
                    <>
                        {user.role === 'citizen' && (
                            <Link to="/citizen">Dashboard</Link>
                        )}

                        {user.role === 'admin' && (
                            <Link to="/admin">Dashboard</Link>
                        )}

                        {user.role === 'wardMember' && (
                            <Link to="/ward-member">Dashboard</Link>
                        )}

                        <button onClick={logout}>Logout</button>
                    </>
                )}

                {!token && (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Navbar;