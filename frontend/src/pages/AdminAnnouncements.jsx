
import { useEffect, useState } from 'react';
import axios from 'axios';
import { BASEURL } from '../config/api';

function AdminAnnouncements() {
    const [announcements, setAnnouncements] = useState([]);
    const [announcement, setAnnouncement] = useState({
        title: '',
        description: ''
    });

    const fetchAnnouncements = async () => {
        const res = await axios.get(
            `${BASEURL}/api/management/announcements`
        );

        setAnnouncements(res.data.data || []);
    };

    const change = (e) => {
        setAnnouncement({
            ...announcement,
            [e.target.name]: e.target.value
        });
    };

    const submit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem('accessToken');

        const res = await axios.post(
            `${BASEURL}/api/management/announcements`,
            announcement,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert(res.data.message);

        setAnnouncement({
            title: '',
            description: ''
        });

        fetchAnnouncements();
    };

    const deleteAnnouncement = async (id) => {
        if (!window.confirm('Delete this announcement?')) return;

        const token = localStorage.getItem('accessToken');

        const res = await axios.delete(
            `${BASEURL}/api/management/announcements/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert(res.data.message);
        fetchAnnouncements();
    };

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    return (
        <div className="dashboard">
            <h1>Manage Announcements</h1>

            <form className="issue-form" onSubmit={submit}>
                <h2>Publish New Announcement</h2>

                <input
                    type="text"
                    name="title"
                    placeholder="Announcement Title"
                    value={announcement.title}
                    onChange={change}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Announcement Description"
                    value={announcement.description}
                    onChange={change}
                    required
                />

                <button type="submit">Publish Announcement</button>
            </form>

            <h2>Existing Announcements</h2>

            <div className="issue-list">
                {announcements.map((item) => (
                    <div className="issue-card" key={item._id}>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>

                        <button
                            onClick={() => deleteAnnouncement(item._id)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminAnnouncements;
