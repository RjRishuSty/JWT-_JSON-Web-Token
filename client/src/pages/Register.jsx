import React from 'react';
import { Box, Typography, Container, Button } from '@mui/material';

const Register = () => {
    return (
        <Container sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h2" gutterBottom>Register</Typography>
            <Button variant="contained">Register</Button>
        </Container>
    );
};
export default Register;
