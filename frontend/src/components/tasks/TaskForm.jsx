import React, { useState, useEffect } from "react";
import {
    Box,
    TextField,
    Button,
    MenuItem,
    Paper,
    Grid,
    Typography,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { createTask, updateTask } from "../../features/tasks/tasksSlice";

const priorities = ["low", "medium", "high"];

export default function TaskForm({ editing = null, onDone }) {
    const [form, setForm] = useState({
        title: "",
        description: "",
        dueDate: "",
        priority: "low",
    });
    const [submitting, setSubmitting] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        if (editing) {
            setForm({
                title: editing.title,
                description: editing.description || "",
                dueDate: editing.dueDate ? editing.dueDate.slice(0, 10) : "",
                priority: editing.priority || "low",
            });
        }
    }, [editing]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.title) return;

        // validate dueDate is not in the past
        if (form.dueDate) {
            const selectedDate = new Date(form.dueDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                alert("Due date cannot be in the past.");
                return;
            }
        }

        setSubmitting(true);
        try {
            if (editing) {
                await dispatch(updateTask({ id: editing._id, data: form }));
            } else {
                await dispatch(createTask(form));
                setForm({ title: "", description: "", dueDate: "", priority: "low" });
            }
            onDone && onDone();
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Paper
            sx={{
                p: { xs: 2, sm: 3 },
                mb: 2,
                borderRadius: 3,
                boxShadow: 3,
            }}
        >
            <Typography variant="h6" gutterBottom>
                {editing ? "Update Task" : "Add New Task"}
            </Typography>

            <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                    {/* Title */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            label="Title"
                            fullWidth
                            required
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />
                    </Grid>

                    {/* Due Date */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            label="Due Date"
                            type="date"
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                            value={form.dueDate}
                            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                        />
                    </Grid>

                    {/* Description */}
                    <Grid item xs={12}>
                        <TextField
                            label="Description"
                            fullWidth
                            multiline
                            rows={2}
                            value={form.description}
                            onChange={(e) =>
                                setForm({ ...form, description: e.target.value })
                            }
                        />
                    </Grid>

                    {/* Priority */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            select
                            label="Priority"
                            fullWidth
                            value={form.priority}
                            onChange={(e) => setForm({ ...form, priority: e.target.value })}
                        >
                            {priorities.map((p) => (
                                <MenuItem key={p} value={p}>
                                    {p.toUpperCase()}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    {/* Buttons */}
                    <Grid item xs={12} sm={6} display="flex" alignItems="center" gap={1}>
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            sx={{ py: 1.5 }}
                            disabled={!form.title || submitting}
                        >
                            {editing ? "Update Task" : "Add Task"}
                        </Button>

                        {editing && (
                            <Button
                                variant="outlined"
                                color="secondary"
                                onClick={() => onDone && onDone()}
                                fullWidth
                                sx={{ py: 1.5 }}
                            >
                                Cancel
                            </Button>
                        )}
                    </Grid>
                </Grid>
            </form>
        </Paper>
    );
}
