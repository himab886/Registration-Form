const express = require('express');
const path = require('path');
const app = express();
const port = 5000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files from 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Route to serve HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'regFormServer.html'));
});

// POST route for form submission
app.post('/submit', (req, res) => {
    console.log('Form data received:', req.body);
    res.send(`Form submitted successfully! Welcome ${req.body.fname} ${req.body.lname}`);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});