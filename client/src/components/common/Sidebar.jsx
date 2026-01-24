import React from 'react';
import { Box, List, ListItem, ListItemText, Drawer, Button, Typography, Stack, Divider } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { navLinks } from '../../Object/NavLinks';
import Logo from './Logo';
import { fadeIn, staggerContainer } from '../../animation';
import { IoMdClose } from "react-icons/io";

const Sidebar = ({ open, onClose }) => {
    const { isAuthenticated } = useSelector((state) => state.auth);

    return (
        <Drawer
            anchor="top"
            variant="temporary"
            open={open}
            onClose={onClose}
            sx={{
                display: { xs: 'block', md: 'none' },
                '& .MuiDrawer-paper': {
                    boxSizing: 'border-box',
                    width: '100%',
                    height: '100dvh',
                    bgcolor: 'background.default',
                },
            }}
        >
            <Box onClick={onClose} sx={{ height: '100%' }}>

                <Stack flexDirection='row' justifyContent='space-between' alignItems='center' sx={{ p: 3 }}>
                    <Logo isScrolled={true} />
                    <IoMdClose size={28} onClick={onClose} />
                </Stack>
                <Divider sx={{ borderBottom: '1px solid #E9EDC9', mb: 4 }} />

                <Box
                    component={motion.div}
                    variants={staggerContainer}
                    initial="hidden"
                    animate="show"
                    sx={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%', alignItems: 'center', pl: 3 }}
                >
                    {navLinks.map((item, index) => (
                        <Box
                            key={item.label}
                            component={motion.div}
                            variants={fadeIn('up', 'spring', index * 0.1, 0.5)}
                            sx={{ width: '100%' }}
                        >
                            <Link to={item.path} style={{ textDecoration: 'none', width: '100%', display: 'block' }}>
                                <Typography
                                    variant='h6'
                                    sx={{
                                        fontWeight: 600,
                                        color: 'text.primary',
                                        transition: '0.3s',
                                        '&:hover': { color: 'primary.contrastText' }
                                    }}
                                >
                                    {item.label}
                                </Typography>
                            </Link>
                        </Box>
                    ))}

                    <Box
                        component={motion.div}
                        variants={fadeIn('up', 'spring', 0.5, 0.5)}
                        sx={{ mt: 4 }}
                    >
                        {isAuthenticated ? (
                            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
                                <Typography variant='h4' color="primary">Dashboard</Typography>
                            </Link>
                        ) : (
                            <Button
                                component={Link}
                                to="/contact"
                                variant="contained"
                                size="large"
                                sx={{
                                    minWidth: 200,
                                    py: 1.5,
                                    fontSize: '1.2rem',
                                    borderRadius: 4
                                }}
                            >
                                Get In Touch
                            </Button>
                        )}
                    </Box>
                </Box>
            </Box>
        </Drawer>
    );
};

export default Sidebar;
