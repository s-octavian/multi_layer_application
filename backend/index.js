const express = require('express');
const cors = require('cors');
const mysql = require('mysql');

require('dotenv').config();

// Create express application
const app = express();
app.use(cors());
app.use(express.json());

// Configure MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'appuser',
    password: process.env.DB_PASSWORD, // Use environment variable for the DB password
    database: 'mydb'
});
// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL Database');
});