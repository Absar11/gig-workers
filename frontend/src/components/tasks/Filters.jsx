import React from "react";
import { Box, TextField, MenuItem, Button, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function Filters({ filters, onChange }) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const handlePriorityChange = (e) => {
        onChange({ ...filters, priority: e.target.value });
    };

    const handleStatusChange = (e) => {
        const val = e.target.value;
        let completed = "";
        if (val === "true") completed = true;
        if (val === "false") completed = false;
        onChange({ ...filters, completed });
    };

    const handleReset = () => {
        onChange({ priority: "", completed: "" });
    };

    return (
        <Box
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                p: 2,
                mb: 2,
                backgroundColor: "background.paper",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    gap: 1.5,
                    alignItems: isMobile ? "stretch" : "center",
                }}
            >
                <TextField
                    select
                    label="Priority"
                    size="small"
                    variant="outlined"
                    value={filters.priority || ""}
                    onChange={handlePriorityChange}
                    sx={{ minWidth: 120 }}
                >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="low">Low</MenuItem>
                    <MenuItem value="medium">Medium</MenuItem>
                    <MenuItem value="high">High</MenuItem>
                </TextField>

                <TextField
                    select
                    label="Status"
                    size="small"
                    variant="outlined"
                    value={filters.completed === "" ? "" : String(filters.completed)}
                    onChange={handleStatusChange}
                    sx={{ minWidth: 150 }}
                >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="true">Completed</MenuItem>
                    <MenuItem value="false">Incomplete</MenuItem>
                </TextField>

                <Button
                    variant="outlined"
                    color="secondary"
                    size="small"
                    onClick={handleReset}
                >
                    Reset
                </Button>
            </Box>
        </Box>
    );
}
