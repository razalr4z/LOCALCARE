
import { useEffect, useState } from 'react';
import axios from 'axios';
import { BASEURL } from '../config/api';

function MyIssues() {

    const [issues, setIssues] = useState([]);

    const fetchIssues = async () => {

        const token = localStorage.getItem('accessToken');

        const res = await axios.get(
            `${BASEURL}/api/issues/my-issues`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setIssues(res.data.data);
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    return (
        <div className="dashboard">

            <h1>My Reported Issues</h1>

            <p>Track the progress of your complaints.</p>

            {issues.length === 0 ? (
                <p>No issues reported yet.</p>
            ) : (

                <div className="issue-list">

                    {issues.map((item) => (

                        <div className="issue-card" key={item._id}>

                            <h3>{item.title}</h3>

                            <p><strong>Complaint ID:</strong> {item.complaintId}</p>

                            <p><strong>Category:</strong> {item.category}</p>

                            <p><strong>Ward:</strong> {item.wardNumber}</p>

                            <p><strong>Status:</strong> {item.status}</p>

                            <p><strong>Priority:</strong> {item.priority}</p>

                            <p><strong>Location:</strong> {item.location.address}</p>

                            {item.photo && (
                                <img
                                    src={`${BASEURL}${item.photo}`}
                                    alt="Reported issue"
                                    width="200"
                                />
                            )}

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default MyIssues;
