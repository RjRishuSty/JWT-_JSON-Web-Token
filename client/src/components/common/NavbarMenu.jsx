import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MdContactless } from "react-icons/md";
import { navLinks } from '../../Object/NavLinks'
import { motion } from 'framer-motion'
import { fadeIn, staggerContainer } from '../../animation'

const NavbarMenu = () => {
    const { pathname } = useLocation();
    return (
        <Box
            component={motion.div}
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            animate="show"
            sx={{ display: { xs: 'none', md: 'flex' }, gap: 5, alignItems: 'center' }}
        >
            {navLinks.map((item, index) => {
                const isActive = item.path === pathname;
                return (
                    <motion.div
                        key={item.label}
                        variants={fadeIn('down', 'spring', index * 0.1, 0.5)}
                    >
                        <Typography
                            component={Link}
                            to={item.path}
                            variant='body1'
                            sx={{
                                color: isActive ? 'action.isHover' : 'inherit',
                                fontWeight: 500,
                                '&:hover': {
                                    color: isActive ? 'action.isHover' : 'action.isHover',
                                    textDecoration: isActive ? 'none' : 'underline',
                                    textUnderlineOffset: 8,
                                }
                            }}
                        >
                            {item.label}
                        </Typography>
                    </motion.div>
                )
            })}
            <motion.div variants={fadeIn('left', 'spring', 0.5, 0.75)}>
                <Button endIcon={<MdContactless />} variant="contained">
                    Get In Touch
                </Button>
            </motion.div>
        </Box>
    )
}

export default NavbarMenu
