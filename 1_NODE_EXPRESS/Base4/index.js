const express = require('express');
const users = require('./Base4/MOCK_DATA (1).json');

const app = express();
const PORT = 8000;

// Get all users
app.get('/api/users', (req, res) => {
    res.json(users);
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(user => user.id === id);

    return res.json(user);
});

//Rest Api

app.post('/api/users', (req, res) => {
    //creted the new user
    return res.json({status: "pending"});
});

app.delete('/api/users', (req, res) => {
    //creted the new user
    return res.json({status: "pending"});
});


app.listen(PORT, () => {
    console.log('Server Started');
});