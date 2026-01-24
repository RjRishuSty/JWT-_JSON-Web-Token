import { Box, Icon, IconButton, Typography } from '@mui/material'
import React from 'react'

const HeroCardContent = ({ title, subtitle, icon }) => {
    const Icon = icon;
    return (
        <>
            <IconButton
                sx={{
                    width: 60,
                    height: 60,
                    bgcolor: '#8BC34A',
                    color: '#fff',
                    borderRadius: '50%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                    flexShrink: 0,
                    boxShadow: '0 0 0 4px rgba(139, 195, 74, 0.3)',
                    "&:hover": {
                        bgcolor: 'primary.main'
                    }
                }}
            >
                {Icon}
            </IconButton>

            <Box>
                <Typography gutterBottom variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                    {title}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.2, display: 'block' }}>
                    {subtitle}
                </Typography>
            </Box>
        </>
    )
}

export default HeroCardContent