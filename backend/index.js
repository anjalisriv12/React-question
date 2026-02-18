import express from "express";

const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: "Completed Backend Project", completed: true },
  { id: 2, title: "Updating the Frontend Project UI", completed: false }
];

app.get("/tasks", (req, res) => {
  const { completed } = req.query;
  const result = completed
    ? tasks.filter(t => t.completed === (completed === "true"))
    : tasks;
  res.json(result);
});

app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  task ? res.json(task) : res.status(404).send("Not found");
});

app.post("/tasks", (req, res) => {
  if (!req.body.title) return res.status(400).send("Title required");

  const newTask = {
    id: Date.now(),
    title: req.body.title,
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).send("Not found");

  Object.assign(task, req.body);
  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  return res.status(204).json({message: `Deleted Successfully`});
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
