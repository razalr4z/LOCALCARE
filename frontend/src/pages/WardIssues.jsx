
import { useEffect, useState } from 'react';
import axios from 'axios';
import { BASEURL } from '../config/api';

function WardIssues() {
    const [issues, setIssues] = useState([]);

    const fetchIssues = async () => {
        const token = localStorage.getItem('accessToken');

        const res = await axios.get(
            `${BASEURL}/api/issues/`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setIssues(res.data.data);
    };

    const updateStatus = async (id, status) => {
        const token = localStorage.getItem('accessToken');

        const note = prompt('Enter an update note:');

        if (note === null) return;

        await axios.patch(
            `${BASEURL}/api/issues/${id}/status`,
            {
                status,
                note
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert('Issue status updated successfully!');
        fetchIssues();
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    return (
        <div className="dashboard">
            <h1>Ward Issues</h1>
            <p>View and manage complaints in your assigned ward.</p>

            {issues.length === 0 ? (
                <p>No issues found in your ward.</p>
            ) : (
                <div className="issue-list">
                    {issues.map((item) => (
                        <div className="issue-card" key={item._id}>
                            <h3>{item.title}</h3>

                            <p><strong>Complaint ID:</strong> {item.complaintId}</p>
                            <p><strong>Citizen:</strong> {item.name}</p>
                            <p><strong>Category:</strong> {item.category}</p>
                            <p><strong>Ward:</strong> {item.wardNumber}</p>
                            <p><strong>Priority:</strong> {item.priority}</p>
                            <p><strong>Status:</strong> {item.status}</p>
                            <p><strong>Description:</strong> {item.description}</p>
                            <p><strong>Location:</strong> {item.location.address}</p>

                            {item.photo && (
                                <img
                                    src={`${BASEURL}${item.photo}`}
                                    alt="Reported issue"
                                    width="200"
                                />
                            )}

                            <label>Update Status:</label>

                            <select
                                value={item.status}
                                onChange={(e) =>
                                    updateStatus(item._id, e.target.value)
                                }
                            >
                                <option value="Pending">Pending</option>
                                <option value="Verified">Verified</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default WardIssues;
