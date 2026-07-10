const express = require('express');
const fs = require('fs');
const users = require('./MOCK_DATA (1).json');

const app = express();
const PORT = 8000;

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use((req, res, next) => {
    console.log("Hello from middleware 1");
    req.myUserName = "Anuj gangwar";
    next();
});

app.use((req, res, next) => {
    fs.appendFile(
        'log.txt',
        `${Date.now()}: ${req.method} ${req.path}\n`,
        (err) => {
            if (err) {
                console.log(err);
            }
            next();
        }
    );
});

// REST API
app.get('/api/users', (req, res) => {
    res.setHeader('X-MyName', 'piyush Garg');
    return res.json(users);
});

app.listen(PORT, () => {
    console.log(`Server Started`);
});