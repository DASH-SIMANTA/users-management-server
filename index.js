const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;

//middleware
app.use(cors());
app.use(express.json());

const users = [
    { id: 1, name: 'John Doe', email: 'johndoe@gmail.com' },
    { id: 2, name: 'Jane Smith', email:'janesmith@gmail.com' },
    { id: 3, name: 'Alice Johnson', email: 'alicejohnson@gmail.com' },
    { id: 4, name: 'Bob Brown', email: 'bobbrown@gmail.com' },
]

app.get('/', (req, res) => {
  res.send('users management server is running');
});

app.post('/users', (req, res) => {
    console.log('post api called');
    const user = req.body;
    user.id = users.length + 1;
    users.push(user);
    res.send(user);
});

app.get('/users', (req, res) => {
    res.send(users);
});

app.listen(port, () => {
  console.log(`users management server is running on port: ${port}`);
});