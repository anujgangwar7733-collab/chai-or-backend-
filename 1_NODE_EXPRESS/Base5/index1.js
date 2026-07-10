const express = require('express');
const fs = require('fs');
const users = require('./MOCK_DATA (1).json');

const app = express();
const PORT = 8000;


//Middleware

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use((req, res, next) => {
    console.log("Hello from middleware 1");
    return res.end("Hey")  // that is not run next middleware
});

app.use((req, res, next) => {
    console.log("Hello from middleware 2");
    return res.end("Hey")
});


//Rest APi
app.route('/api/users')

.get((req, res) => {
    return res.json(users);
})

.post((req, res) => {
    const user = req.body;

    users.push({ ...user, id: users.length + 1 });

    fs.writeFile('./MOCK_DATA (1).json', JSON.stringify(users, null, 2), (err) => {
        if (err) {
            return res.status(500).json({ status: 'error' });
        }

        return res.json({
            status: 'pending',
            user
        });
    });
})

.delete((req, res) => {
    return res.json({
        status: 'success',
        message: 'Delete route called'
    });
});

app.listen(PORT, () => {
    console.log('Server Started');
});