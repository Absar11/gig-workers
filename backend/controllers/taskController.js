const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const task = await Task.create({
      user: req.user._id,
      title,
      description: description || "",
      dueDate: dueDate ? new Date(dueDate) : undefined,
      priority: priority || "low",
    });

    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const { priority, completed } = req.query;
    const filter = { user: req.user._id };
    if (priority) filter.priority = priority;
    if (typeof completed !== "undefined" && completed !== "")
      filter.completed = completed === "true";

    // sort by dueDate ascending (nulls last)
    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: 1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });

    const { title, description, dueDate, priority, completed } = req.body;

    if (typeof title !== "undefined") task.title = title;
    if (typeof description !== "undefined") task.description = description;
    if (typeof dueDate !== "undefined")
      task.dueDate = dueDate ? new Date(dueDate) : undefined;
    if (typeof priority !== "undefined") task.priority = priority;
    if (typeof completed !== "undefined") task.completed = completed;

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });

    await task.remove();
    res.json({ message: "Task removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
