
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BASEURL } from '../config/api';

function ReportIssue() {

    const navigate = useNavigate();

    const [issue, setIssue] = useState({
        name: '',
        phone: '',
        email: '',
        title: '',
        description: '',
        category: '',
        priority: 'Medium',
        wardNumber: '',
        address: '',
        landmark: '',
        latitude: '',
        longitude: '',
        photo: null
    });

    const change = (e) => {
        const { name, value, files } = e.target;

        setIssue({
            ...issue,
            [name]: name === 'photo' ? files[0] : value
        });
    };

    const submit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem('accessToken');

        const formData = new FormData();

        Object.entries(issue).forEach(([key, value]) => {
            if (value !== null && value !== '') {
                formData.append(key, value);
            }
        });

        const res = await axios.post(
            `${BASEURL}/api/issues/`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert(res.data.message || 'Issue reported successfully!');

        navigate('/citizen');
    };

    return (
        <div className="dashboard">

            <h1>Report an Issue</h1>

            <p>Submit your local problems to the Panchayat.</p>

            <form className="issue-form" onSubmit={submit}>

                <h3>Personal Information</h3>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={issue.name}
                    onChange={change}
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={issue.phone}
                    onChange={change}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={issue.email}
                    onChange={change}
                    required
                />

                <h3>Issue Details</h3>

                <input
                    type="text"
                    name="title"
                    placeholder="Issue Title"
                    value={issue.title}
                    onChange={change}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Describe the issue"
                    value={issue.description}
                    onChange={change}
                    required
                />

                <select
                    name="category"
                    value={issue.category}
                    onChange={change}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Road damage">Road damage</option>
                    <option value="Streetlight problems">Streetlight problems</option>
                    <option value="Water supply problems">Water supply problems</option>
                    <option value="Drainage issues">Drainage issues</option>
                    <option value="Waste management">Waste management</option>
                    <option value="Public toilet issues">Public toilet issues</option>
                    <option value="Other">Other</option>
                </select>

                <select
                    name="priority"
                    value={issue.priority}
                    onChange={change}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                </select>

                <h3>Location Details</h3>

                <input
                    type="number"
                    name="wardNumber"
                    placeholder="Ward Number"
                    value={issue.wardNumber}
                    onChange={change}
                    required
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={issue.address}
                    onChange={change}
                    required
                />

                <input
                    type="text"
                    name="landmark"
                    placeholder="Nearby Landmark"
                    value={issue.landmark}
                    onChange={change}
                />

                <input
                    type="number"
                    step="any"
                    name="latitude"
                    placeholder="Latitude"
                    value={issue.latitude}
                    onChange={change}
                    required
                />

                <input
                    type="number"
                    step="any"
                    name="longitude"
                    placeholder="Longitude"
                    value={issue.longitude}
                    onChange={change}
                    required
                />

                <h3>Upload Photograph</h3>

                <input
                    type="file"
                    name="photo"
                    accept="image/*"
                    onChange={change}
                />

                <button type="submit">
                    Submit Issue
                </button>

            </form>

        </div>
    );
}

export default ReportIssue;
