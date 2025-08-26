import React, { useState } from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    Link,
    IconButton,
    InputAdornment,
    Alert,
    CircularProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../features/auth/authSlice";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch();
    const { loading, error } = useSelector((s) => s.auth);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await dispatch(register(form));
        if (res.type.endsWith("fulfilled")) navigate("/");
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
            <Paper sx={{ p: 4, width: "100%", maxWidth: 420 }}>
                <Box sx={{ textAlign: "center", mb: 2 }}>
                    <img
                        src="/images/hero1.png"
                        alt="hero"
                        style={{ width: 120, height: 120 }}
                    />
                    <Typography variant="h6" sx={{ mt: 2 }}>
                        Let&apos;s get started!
                    </Typography>
                </Box>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Name"
                        fullWidth
                        sx={{ mb: 2 }}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />

                    <TextField
                        label="Email"
                        type="email"
                        fullWidth
                        sx={{ mb: 2 }}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />

                    <TextField
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        fullWidth
                        sx={{ mb: 2 }}
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        sx={{ mb: 1 }}
                    >
                        {loading ? <CircularProgress size={24} /> : "Sign up"}
                    </Button>
                </form>

                <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
                    Already have an account?{" "}
                    <Link component={RouterLink} to="/login">
                        Log in
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}
