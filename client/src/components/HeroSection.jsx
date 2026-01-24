import React from 'react';
import { Box, Typography, Button, Container, Stack, Grid, Card } from '@mui/material';
import { motion } from 'framer-motion';
import { MdArrowOutward } from "react-icons/md";
import { GiCow } from "react-icons/gi";
import heroImage from '../assets/background/hero-img.png'
import BackgroundEffect from './common/BackgroundEffect';
import { fadeIn, staggerContainer } from '../animation';
import { heroCardData } from '../Object/heroCardData';
import CustomCards from './cards/CustomCards';

const HeroSection = () => {
    return (
        <Box sx={{
            minHeight: '100dvh',
            position: 'relative',
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            py: 15
        }}>
            <BackgroundEffect addShadow={3} />

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, px: { xs: 2, md: 8 } }}>
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                >
                    <Box sx={{ maxWidth: '1000px', color: "primary.contrastText", mt: 5 }}>
                        <motion.div variants={fadeIn('down', 'tween', 0.2, 1)}>
                            <Stack flexDirection='row' justifyContent='start' alignItems='end' mb={2} gap={1}>
                                <GiCow size={40} color="white" />
                                <Typography variant="h6" sx={{ color: 'inherit', fontWeight: 500, letterSpacing: '1px', }}>
                                    Quality You Can Taste in Every Drop.
                                </Typography>
                            </Stack>
                        </motion.div>

                        <motion.div variants={fadeIn('right', 'tween', 0.2, 1)}>
                            <Typography
                                variant="h1"
                                sx={{
                                    color: 'inherit',
                                    fontWeight: 700,
                                    fontSize: { xs: '3rem', md: '5.5rem' },
                                    lineHeight: 1.3,
                                    mb: 3
                                }}
                            >
                                Driving Growth <br />
                                the <span style={{ color: 'inherit' }}>Organic Way</span>
                            </Typography>
                        </motion.div>

                        <motion.div variants={fadeIn('up', 'tween', 0.2, 1)}>
                            <Typography
                                variant="body1"
                                sx={{
                                    color: 'text.primary',
                                    fontWeight: 400,
                                    mb: 6,
                                    fontSize: { xs: '1rem', md: '1.25rem' },
                                    lineHeight: 1.6,
                                    maxWidth: '800px'
                                }}
                            >
                                <span style={{ color: 'inherit', fontWeight: 700 }}>We believe purity starts at the farm  —  </span> We make our own organic animal feed (Pashu Aahar) to ensure our cows and goats stay healthy. When the animals are happy, the milk is better for your family.
                            </Typography>
                        </motion.div>
                    </Box>
                    <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }} sx={{ mt: { xs: 5, md: 7 } }}>
                        {heroCardData.map((item, index) =>
                            <Grid key={index} size={{ xs: 12, sm: 12, md: 4.5 }} component={motion.div} variants={fadeIn('up', 'spring', 0.3, 1)}>
                                <CustomCards useIn='heroSection' data={item} />
                            </Grid>)}

                        <Grid size={{ xs: 12, sm: 12, md: 3 }} sx={{ justifyContent: 'center', display: 'flex', alignItems: 'center' }} component={motion.div} variants={fadeIn('up', 'spring', 0.9, 1)}>
                            <Button
                                size='large'
                                variant="contained"
                                endIcon={<MdArrowOutward />}
                            >
                                Explore More
                            </Button>
                        </Grid>
                    </Grid>
                </motion.div>
            </Container >
        </Box >
    );
};


export default HeroSection;
