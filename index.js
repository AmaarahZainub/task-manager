const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello! My Task Manager server is running!');
});

// MOVE THIS HERE (Above app.listen)
app.get('/tasks', (req, res) => {
    const myTasks = ["Buy Milk", "Clean Room", "Study Ethics"];
    res.json(myTasks);
});

// THIS MUST BE AT THE VERY BOTTOM
app.listen(port, () => {
    console.log('Server is starting... visit http://localhost:3000 in your browser');
});