import React from "react";
import {
    Card,
    CardContent,
    Typography,
    Chip,
    IconButton,
    Stack,
    Checkbox,
    useMediaQuery,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useDispatch } from "react-redux";
import { deleteTask, updateTask } from "../../features/tasks/tasksSlice";
import { format, isBefore } from "date-fns";
import { useTheme } from "@mui/material/styles";

export default function TaskItem({ task, onEdit }) {
    const dispatch = useDispatch();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    // 🎨 Priority color mapping
    const getPriorityColor = (priority) => {
        switch (priority) {
            case "high":
                return "error"; // red
            case "medium":
                return "warning"; // orange
            case "low":
                return "success"; // green
            default:
                return "default";
        }
    };

    // 🟢 Toggle completion
    const handleToggleComplete = () => {
        dispatch(updateTask({ id: task._id, data: { completed: !task.completed } }));
    };

    // 🔴 Overdue check
    const overdue = task.dueDate && isBefore(new Date(task.dueDate), new Date());

    return (
        <Card
            sx={{
                mb: 2,
                borderRadius: 3,
                boxShadow: 2,
                p: 1,
            }}
        >
            <CardContent>
                <Stack
                    direction={isMobile ? "column" : "row"}
                    spacing={2}
                    alignItems={isMobile ? "flex-start" : "center"}
                    justifyContent="space-between"
                >
                    {/* Left section: Title + description + due date */}
                    <Stack spacing={1} flex={1}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                            <Checkbox
                                checked={task.completed}
                                onChange={handleToggleComplete}
                                color="success"
                                size="small"
                            />
                            <Typography
                                variant="h6"
                                noWrap={!isMobile}
                                sx={{
                                    textDecoration: task.completed ? "line-through" : "none",
                                    opacity: task.completed ? 0.6 : 1,
                                }}
                            >
                                {task.title}
                            </Typography>
                        </Stack>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                                wordBreak: "break-word",
                                display: "-webkit-box",
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                            }}
                        >
                            {task.description}
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 500,
                                color: overdue && !task.completed ? "error.main" : "inherit",
                            }}
                        >
                            Due: {task.dueDate ? format(new Date(task.dueDate), "dd MMM yyyy") : "—"}
                        </Typography>
                    </Stack>

                    {/* Right section: Priority + Actions */}
                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{
                            flexShrink: 0,
                            mt: isMobile ? 1 : 0,
                            flexWrap: "wrap",
                        }}
                    >
                        <Chip
                            label={task.priority.toUpperCase()}
                            color={getPriorityColor(task.priority)}
                            sx={{ fontWeight: "bold" }}
                        />

                        <IconButton
                            onClick={() => onEdit(task)}
                            size="small"
                            color="primary"
                            aria-label="Edit task"
                        >
                            <EditIcon />
                        </IconButton>

                        <IconButton
                            onClick={() => dispatch(deleteTask(task._id))}
                            size="small"
                            color="error"
                            aria-label="Delete task"
                        >
                            <DeleteIcon />
                        </IconButton>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    );
}
