import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BASEURL } from '../config/api';

function Login() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: '',
        password: ''
    });

    const change = (e) => {
        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value
        });
    };

    const submit = async (e) => {
        e.preventDefault();

        const res = await axios.post(
            `${BASEURL}/api/auth/login`,
            user
        );

        localStorage.setItem('accessToken', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));

        if (res.data.user.role === 'admin') {
            navigate('/admin');
        }
        else if (res.data.user.role === 'wardMember') {
            navigate('/ward-member');
        }
        else {
            navigate('/citizen');
        }
    };

    return (
        <div className="auth-container">

            <form className="auth-form" onSubmit={submit}>

                <h2>LOCALCARE</h2>
                <h3>Login to Your Account</h3>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={user.email}
                    onChange={change}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={user.password}
                    onChange={change}
                    required
                />

                <button type="submit">Login</button>

                <p>
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

            </form>

        </div>
    );
}

export default Login;