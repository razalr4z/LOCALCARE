
import { useEffect, useState } from 'react';
import axios from 'axios';
import { BASEURL } from '../config/api';

function Announcements() {
    const [announcements, setAnnouncements] = useState([]);

    const fetchAnnouncements = async () => {
        const res = await axios.get(
            `${BASEURL}/api/management/announcements`
        );

        setAnnouncements(res.data.data);
    };

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    return (
        <div className="dashboard">
            <h1>Panchayat Announcements</h1>
            <p>Stay updated with the latest local announcements.</p>

            {announcements.length === 0 ? (
                <p>No announcements available.</p>
            ) : (
                <div className="issue-list">
                    {announcements.map((item) => (
                        <div className="issue-card" key={item._id}>
                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                            <p>
                                <strong>Published by:</strong>{' '}
                                {item.createdBy?.name || 'Panchayat Admin'}
                            </p>

                            <p>
                                <strong>Date:</strong>{' '}
                                {new Date(item.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Announcements;
