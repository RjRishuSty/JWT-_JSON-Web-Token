import React from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <Container sx={{ py: 8 }}>
            <Typography variant="h2" gutterBottom>Dashboard</Typography>
            <Typography variant="body1">Welcome to your dashboard.</Typography>
            <Button variant="outlined" onClick={handleLogout} sx={{ mt: 2 }}>Logout</Button>
        </Container>
    );
};
export default Dashboard;
