const express = require('express');
const app = express();

// This lets the server handle data from forms and JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// This is your Database (Requirement: Title, Description, Status, Due Date)
let tasks = [
    { id: 1, title: "Complete Week 1", description: "API is ready", status: "Completed", dueDate: "2026-01-10" }
];

// --- VIEW ROUTES (For your Video) ---

app.get('/tasks', (req, res) => {
    let listItems = tasks.map(t => `
        <li style="border: 1px solid #ddd; padding: 15px; margin-bottom: 10px; list-style: none; border-left: 5px solid blue;">
            <strong>${t.title}</strong> [${t.status}]<br>
            <p>${t.description}</p>
            <small>Due: ${t.dueDate}</small>
            <form action="/tasks/delete/${t.id}" method="POST" style="display:inline;">
                <button style="color:red; margin-top:10px;">Delete Task</button>
            </form>
        </li>`).join('');

    res.send(`
        <body style="font-family: Arial; max-width: 600px; margin: auto; padding: 20px;">
            <h1>Task Management System</h1>
            
            <div style="background: #f9f9f9; padding: 20px; border-radius: 8px;">
                <h3>Add New Task</h3>
                <form action="/tasks" method="POST">
                    <input name="title" placeholder="Title" required style="width:100%; padding:8px; margin-bottom:10px;"><br>
                    <textarea name="description" placeholder="Description" style="width:100%; padding:8px; margin-bottom:10px;"></textarea><br>
                    <input name="dueDate" type="date" style="width:100%; padding:8px; margin-bottom:10px;"><br>
                    <button type="submit" style="background:green; color:white; padding:10px; width:100%; border:none; cursor:pointer;">Create Task</button>
                </form>
            </div>

            <hr>
            <h2>My Tasks</h2>
            <ul>${listItems}</ul>
        </body>
    `);
});

// --- API ROUTES (Internship Requirements) ---

// POST /tasks - Create a task
app.post('/tasks', (req, res) => {
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        status: "Pending",
        dueDate: req.body.dueDate
    };
    tasks.push(newTask);
    res.redirect('/tasks'); // Refresh the page to show the new task
});

// DELETE /tasks/:id - Delete a task
app.post('/tasks/delete/:id', (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.redirect('/tasks');
});

app.listen(3000, () => {
    console.log('Server is running! Go to http://localhost:3000/tasks');
});