const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

const connectDB = require('./config/db');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

connectDB();

// Routes
app.use('/api/auth', require('./router/authRoutes'));
app.use('/api/issues', require('./router/issueRoutes'));
app.use('/api/management', require('./router/managementRoutes'));

app.get('/', (req, res) => {
    res.send('LOCALCARE Server is Running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`LOCALCARE Server running on port ${PORT}`);
});