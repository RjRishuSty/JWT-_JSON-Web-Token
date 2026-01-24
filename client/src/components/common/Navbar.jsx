import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Box, IconButton, useTheme, useMediaQuery, Container } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { navVariants } from '../../animation';

import HeroSection from '../HeroSection';
import Logo from './Logo';
import Sidebar from './Sidebar';
import NavbarMenu from './NavbarMenu';

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated } = useSelector((state) => state.auth);
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const navbarStyles = {
        backgroundColor: isScrolled ? 'primary.dark' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        boxShadow: isScrolled ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none',
        transition: 'all 0.3s ease-in-out',
        borderBottom: !isScrolled ? '1px solid rgba(255, 255, 255, 0.3)' : 'none',
        color: 'primary.contrastText',
        py: isScrolled ? 0.5 : 1.5
    };


    return (
        <Box>
            <motion.nav
                variants={navVariants}
                initial="hidden"
                animate="show"
                style={{ position: 'fixed', width: '100%', zIndex: 1100, top: 0, left: 0 }}
            >
                <AppBar position="static" sx={navbarStyles}>
                    <Container maxWidth="xl">
                        <Toolbar disableGutters>
                            <Box component={Link} to="/" sx={{ flexGrow: 1, alignItems: 'center' }}>
                                <Logo isScrolled={isScrolled} />
                            </Box>

                            <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                                <IconButton
                                    size="large"
                                    aria-label="open drawer"
                                    edge="start"
                                    onClick={handleDrawerToggle}
                                >
                                    <MenuIcon fontSize='large' sx={{ color: '#fff' }} />
                                </IconButton>
                            </Box>
                            <NavbarMenu isScrolled={isScrolled} />
                        </Toolbar>
                    </Container>
                    <Sidebar open={mobileOpen} onClose={handleDrawerToggle} />
                </AppBar>
            </motion.nav>
            {isHome && <HeroSection />}
        </Box>
    );
};

export default Navbar;
