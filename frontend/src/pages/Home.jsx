import { Link } from 'react-router-dom';

function Home() {
    return (
        <div>
           
            <section className="hero">
                <h1>Your Panchayat, Your Voice</h1>

                <p>
                    Report local issues, track complaints and
                    help build a better community.
                </p>

                <Link to="/login">
                    Report an Issue
                </Link>
            </section>

            <section>
                <h2>How LOCALCARE Works</h2>

                <div>
                    <h3>1. Report an Issue</h3>
                    <p>Submit complaints with photos and location details.</p>
                </div>

                <div>
                    <h3>2. Track Progress</h3>
                    <p>Monitor the status of your reported complaints.</p>
                </div>

                <div>
                    <h3>3. Get Solutions</h3>
                    <p>Stay informed when local issues are resolved.</p>
                </div>
            </section>

            <footer>
                <p>© 2026 LOCALCARE. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default Home;