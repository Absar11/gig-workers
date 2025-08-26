import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Avatar,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Divider,
    useMediaQuery
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const { user } = useSelector((s) => s.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const isMobile = useMediaQuery('(max-width:600px)'); // responsive check

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
        setDrawerOpen(false);
    };

    const menuItems = user
        ? [
            { text: user.name, action: null },
            { text: 'Logout', action: handleLogout },
        ]
        : [
            { text: 'Login', link: '/login' },
            { text: 'Sign up', link: '/register' },
        ];

    return (
        <>
            <AppBar
                position="static"
                color="transparent"
                elevation={0}
                sx={{
                    borderBottom: '1px solid rgba(0,0,0,0.06)',
                    mb: 2,
                    background: 'linear-gradient(180deg, #6f6de6 0%, #6a66e1 100%)'
                }}
            >
                <Toolbar sx={{ color: '#fff', justifyContent: 'space-between' }}>
                    {/* Left Branding */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: 'white', color: '#6f6de6' }}>✔</Avatar>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Gig Tasks
                        </Typography>
                    </Box>

                    {/* Desktop Menu */}
                    {!isMobile && (
                        <Box>
                            {user ? (
                                <>
                                    <Typography component="span" sx={{ mr: 2 }}>
                                        {user.name}
                                    </Typography>
                                    <Button
                                        variant="outlined"
                                        color="inherit"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button
                                        component={RouterLink}
                                        to="/login"
                                        color="inherit"
                                    >
                                        Login
                                    </Button>
                                    <Button
                                        component={RouterLink}
                                        to="/register"
                                        color="inherit"
                                    >
                                        Sign up
                                    </Button>
                                </>
                            )}
                        </Box>
                    )}

                    {/* Mobile Menu Icon */}
                    {isMobile && (
                        <IconButton
                            color="inherit"
                            onClick={() => setDrawerOpen(true)}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
            >
                <Box
                    sx={{ width: 250 }}
                    role="presentation"
                    onClick={() => setDrawerOpen(false)}
                >
                    <List>
                        {menuItems.map((item, index) => (
                            <ListItem key={index} disablePadding>
                                {item.link ? (
                                    <ListItemButton
                                        component={RouterLink}
                                        to={item.link}
                                    >
                                        <ListItemText primary={item.text} />
                                    </ListItemButton>
                                ) : (
                                    <ListItemButton onClick={item.action || (() => { })}>
                                        <ListItemText primary={item.text} />
                                    </ListItemButton>
                                )}
                            </ListItem>
                        ))}
                    </List>
                    <Divider />
                </Box>
            </Drawer>
        </>
    );
}
