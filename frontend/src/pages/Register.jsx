import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BASEURL } from '../config/api';

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: '',
        email: '',
        phone: '',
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
            `${BASEURL}/api/auth/register`,
            user
        );

        alert(res.data.message);
        navigate('/login');
    };

    return (
        <div className="auth-container">

            <form className="auth-form" onSubmit={submit}>

                <h2>LOCALCARE</h2>
                <h3>Create Your Account</h3>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={user.name}
                    onChange={change}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={user.email}
                    onChange={change}
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={user.phone}
                    onChange={change}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Create Password"
                    value={user.password}
                    onChange={change}
                    required
                />

                <button type="submit">Register</button>

                <p>
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </form>

        </div>
    );
}

export default Register;