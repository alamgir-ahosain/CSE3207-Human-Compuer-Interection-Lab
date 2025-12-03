const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const app = express();

// MySQL Database Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Your MySQL username
  password: 'alamgir', // Your MySQL password
  database: 'reviewDB' // Your database name
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to the MySQL database:', err);
  } else {
    console.log('Connected to the MySQL database.');
  }
});

// Middleware to parse JSON
app.use(bodyParser.json());

// Endpoint to submit a review
app.post('/submit-review', (req, res) => {
  const { design, usability, content } = req.body;

  // Insert the review into the database
  const query = 'INSERT INTO reviews (design, usability, content) VALUES (?, ?, ?)';
  db.query(query, [design, usability, content], (err, result) => {
    if (err) {
      console.error('Error inserting review:', err);
      return res.status(500).json({ message: 'Error submitting review.' });
    }
    res.json({ message: 'Review submitted successfully!' });
  });
});

// Endpoint to fetch all reviews
app.get('/get-reviews', (req, res) => {
  const query = 'SELECT * FROM reviews ORDER BY created_at DESC';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching reviews:', err);
      return res.status(500).json({ message: 'Error fetching reviews.' });
    }
    res.json(results);
  });
});

// Start the server
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
