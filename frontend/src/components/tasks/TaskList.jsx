import React, { useEffect, useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Fab,
    Grid,
    Paper
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, setFilters } from '../../features/tasks/tasksSlice';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import Filters from './Filters';

export default function TaskList() {
    const dispatch = useDispatch();
    const { list, loading, filters } = useSelector((s) => s.tasks);
    const [editing, setEditing] = useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        dispatch(fetchTasks(filters));
    }, [dispatch, filters]);

    const handleFilterChange = (f) => dispatch(setFilters(f));

    // categorize tasks
    const sections = { today: [], tomorrow: [], thisWeek: [], later: [] };
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfTomorrow = new Date(startOfToday);
    startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);
    const endOfTomorrow = new Date(startOfTomorrow);
    endOfTomorrow.setDate(endOfTomorrow.getDate() + 1);
    const startOfWeekEnd = new Date(startOfToday);
    startOfWeekEnd.setDate(startOfWeekEnd.getDate() + 7);

    list.forEach((task) => {
        if (!task.dueDate) {
            sections.later.push(task);
            return;
        }
        const d = new Date(task.dueDate);
        if (d >= startOfToday && d < startOfTomorrow) sections.today.push(task);
        else if (d >= startOfTomorrow && d < endOfTomorrow) sections.tomorrow.push(task);
        else if (d >= startOfToday && d < startOfWeekEnd) sections.thisWeek.push(task);
        else sections.later.push(task);
    });

    return (
        <Container sx={{ mt: 2, mb: 8 }}>
            <Typography variant="h5" gutterBottom>
                My tasks
            </Typography>

            {showForm && (
                <TaskForm
                    editing={editing}
                    onDone={() => {
                        setEditing(null);
                        setShowForm(false);
                    }}
                />
            )}

            <Filters filters={filters} onChange={handleFilterChange} />

            {loading ? (
                <Typography>Loading...</Typography>
            ) : (
                <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={12} md={6}>
                        <Section
                            title="Today"
                            tasks={sections.today}
                            onEdit={(t) => {
                                setEditing(t);
                                setShowForm(true);
                            }}
                        />
                        <Section
                            title="Tomorrow"
                            tasks={sections.tomorrow}
                            onEdit={(t) => {
                                setEditing(t);
                                setShowForm(true);
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Section
                            title="This week"
                            tasks={sections.thisWeek}
                            onEdit={(t) => {
                                setEditing(t);
                                setShowForm(true);
                            }}
                        />
                        <Section
                            title="Later"
                            tasks={sections.later}
                            onEdit={(t) => {
                                setEditing(t);
                                setShowForm(true);
                            }}
                        />
                    </Grid>
                </Grid>
            )}

            {/* Floating Add Button */}
            <Fab
                color="primary"
                aria-label="add"
                sx={{ position: 'fixed', bottom: 24, right: 24 }}
                onClick={() => {
                    setEditing(null);
                    setShowForm(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
            >
                <AddIcon />
            </Fab>
        </Container>
    );
}

function Section({ title, tasks, onEdit }) {
    return (
        <Paper sx={{ p: 2, mb: 2 }}>
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
                {title}
            </Typography>
            {tasks.length === 0 ? (
                <Typography color="text.secondary">No tasks here 🎉</Typography>
            ) : (
                tasks.map((t) => (
                    <TaskItem key={t._id} task={t} onEdit={onEdit} />
                ))
            )}
        </Paper>
    );
}
