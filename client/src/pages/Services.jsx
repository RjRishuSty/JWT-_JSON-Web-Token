import React from 'react';
import { Box, Typography, Container, Grid, Button, Card, CardContent, CardMedia } from '@mui/material';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const servicesList = [
    {
        title: 'Milk Dairy',
        description: 'Bilahari cow milk, rich in A2 protein, delivered fresh to your home.',
        benefits: ['Pure A2 Milk', 'No Preservatives', 'Morning Delivery'],
        image: 'https://images.unsplash.com/photo-1559563362-c667ba5f54b6?q=80&w=2074&auto=format&fit=crop'
    },
    {
        title: 'Cow Farming',
        description: 'Invest in sustainable cow farming and earn steady returns.',
        benefits: ['Expert Care', 'Insured Cattle', 'Monthly Returns'],
        image: 'https://images.unsplash.com/photo-1545468849-57e05698b649?q=80&w=1974&auto=format&fit=crop'
    },
    {
        title: 'Goat Farming',
        description: 'High breed goats raised for premium meat and nutritious milk.',
        benefits: ['Low Maintenance', 'Quick Growth', 'High Demand'],
        image: 'https://images.unsplash.com/photo-1527153818091-1a9638521e2a?q=80&w=2042&auto=format&fit=crop'
    },
    {
        title: 'Pashu Aahar Production',
        description: 'Nutritious, organic feed designed to keep livestock healthy.',
        benefits: ['Balanced Diet', 'Increased Yield', 'Affordable'],
        image: 'https://images.unsplash.com/photo-1605000797499-95a053526e07?q=80&w=2070&auto=format&fit=crop'
    }
];

const Services = () => {
    const { isAuthenticated } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const handleGetService = () => {
        if (isAuthenticated) {
            navigate('/dashboard');
        } else {
            navigate('/login');
        }
    };

    return (
        <Container sx={{ py: 8 }}>
            <Typography variant="h2" align="center" gutterBottom sx={{ mb: 6 }}>
                Our Premium Services
            </Typography>
            <Grid container spacing={4}>
                {servicesList.map((service, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', '&:hover': { transform: 'scale(1.05)', transition: '0.3s' } }}>
                            <CardMedia
                                component="img"
                                height="160"
                                image={service.image}
                                alt={service.title}
                            />
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography gutterBottom variant="h5" component="div" fontWeight="600">
                                    {service.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {service.description}
                                </Typography>
                                <Box component="ul" sx={{ pl: 2, typography: 'body2', color: 'text.secondary' }}>
                                    {service.benefits.map((benefit, i) => (
                                        <li key={i}>{benefit}</li>
                                    ))}
                                </Box>
                            </CardContent>
                            <Box sx={{ p: 2 }}>
                                <Button variant="contained" fullWidth onClick={handleGetService}>
                                    Get This Service
                                </Button>
                            </Box>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};
export default Services;
