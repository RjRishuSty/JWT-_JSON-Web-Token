import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const Blog = () => {
    return (
        <Container sx={{ py: 8 }}>
            <Typography variant="h2" gutterBottom>Blog</Typography>
            <Typography variant="body1">Latest updates from the farm.</Typography>
        </Container>
    );
};
export default Blog;
