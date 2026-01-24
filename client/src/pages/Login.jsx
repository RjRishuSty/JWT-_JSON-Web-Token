import React, { useState } from 'react';
import { Box, Typography, Container, Grid, Paper, Checkbox, FormControlLabel, Link } from '@mui/material';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { StyledInput, AuthButton } from '../components/common/AuthComponents';
import logoFull from '../assets/logo/logo-full.png';

// Use purple gradient for the login page specifically as requested
// const loginBg = 'linear-gradient(135deg, #6C63FF 10%, #4834D4 100%)'; // Generic Purple
const loginBg = 'linear-gradient(135deg, #7F53AC 0%, #647DEE 100%)'; // Closer to screenshot vibe

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate login
        dispatch(loginSuccess({ name: 'Farm User', email }));
        navigate('/dashboard');
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            background: loginBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 2
        }}>
            <Container maxWidth="lg">
                <Paper
                    elevation={24}
                    sx={{
                        borderRadius: '24px',
                        overflow: 'hidden',
                        display: 'flex',
                        minHeight: '600px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                    }}
                >
                    <Grid container>
                        {/* Left Side - Illustration/Image Area */}
                        <Grid item xs={12} md={6} sx={{
                            background: '#F0F4FF', // Light backing
                            display: { xs: 'none', md: 'flex' },
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            p: 4
                        }}>
                            {/* Background Blob/Circle effect similar to screenshot */}
                            <Box sx={{
                                position: 'absolute',
                                width: '300px',
                                height: '300px',
                                background: 'linear-gradient(135deg, #6C63FF 20%, #A29BFE 90%)',
                                borderRadius: '50%',
                                filter: 'blur(60px)',
                                opacity: 0.2,
                                top: '20%',
                            }} />

                            <Box
                                component={motion.div}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}
                            >
                                <Typography variant="h3" fontWeight="bold" color="primary" sx={{ mb: 2, fontFamily: 'Playfair Display' }}>
                                    Welcome Back!
                                </Typography>
                                <Typography variant="body1" color="textSecondary" sx={{ mb: 4, maxWidth: '80%' }}>
                                    Manage your farm services, track orders, and stay connected with nature.
                                </Typography>
                                {/* Illustration Place - Using Logo as requested */}
                                <Box
                                    component="img"
                                    src={logoFull}
                                    alt="Nirmala Farms"
                                    sx={{
                                        width: '80%',
                                        maxWidth: '300px',
                                        filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.15))'
                                    }}
                                />
                            </Box>
                        </Grid>

                        {/* Right Side - Login Form */}
                        <Grid item xs={12} md={6} sx={{ bgcolor: 'white', p: { xs: 4, md: 8 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <Box sx={{ textAlign: 'left', mb: 4 }}>
                                <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>Hello!</Typography>
                                <Typography variant="h5" color="textSecondary" fontWeight="500">Good Morning</Typography>
                            </Box>

                            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>Login your account</Typography>

                            <form onSubmit={handleLogin} style={{ width: '100%' }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                                    <StyledInput
                                        fullWidth
                                        label="Username"
                                        variant="outlined"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <StyledInput
                                        fullWidth
                                        label="Password"
                                        type="password"
                                        variant="outlined"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <FormControlLabel control={<Checkbox color="primary" />} label="Remember me" />
                                        <Link href="#" underline="hover" color="primary" fontWeight="500">
                                            Forgot password?
                                        </Link>
                                    </Box>

                                    <AuthButton type="submit" variant="contained" color="primary" size="large" fullWidth>
                                        Login
                                    </AuthButton>

                                    <Box sx={{ textAlign: 'center', mt: 2 }}>
                                        <Typography variant="body2" color="textSecondary">
                                            Don't have an account? {' '}
                                            <Link href="/register" underline="hover" fontWeight="bold">
                                                Create Account
                                            </Link>
                                        </Typography>
                                    </Box>
                                </Box>
                            </form>
                        </Grid>
                    </Grid>
                </Paper>
            </Container>
        </Box>
    );
};
export default Login;
