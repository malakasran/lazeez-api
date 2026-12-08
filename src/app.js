const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Lazeez API!');
});

app.get('/about', (req, res) => {
    res.send('This is Lazeez API');
});

module.exports = app;