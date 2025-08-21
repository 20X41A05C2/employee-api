const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors'); // Import cors

const app = express();
// Use the port from the environment or 3000 for local testing
const port = process.env.PORT || 3000;

// Use the cors middleware
app.use(cors());

// Securely read database credentials from environment variables
const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
};

const pool = mysql.createPool(dbConfig);

// Define the API endpoint
app.get('/employees/:id', async (req, res) => {
    const employeeId = req.params.id;
    try {
        const [rows] = await pool.query('SELECT name, email FROM employees WHERE employee_id = ?', [employeeId]);
        if (rows.length > 0) {
            res.status(200).json(rows[0]);
        } else {
            res.status(404).json({ error: 'Employee not found' });
        }
    } catch (error) {
        console.error('Database query failed:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(port, () => {
    console.log(`Employee API server is listening on port ${port}`);
});