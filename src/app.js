const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Welcome to CRUD API');
});
app.get('/home', (req, res) => {
    res.send('Welcome to Home');
});
app.get('/about', (req, res) => {
    res.send('Welcome to About');
});
module.exports = app;
