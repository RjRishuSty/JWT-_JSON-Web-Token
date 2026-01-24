import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import { SiHappycow } from "react-icons/si";



const Logo = ({ isScrolled }) => {
    return (
        <Stack flexDirection='row' gap={0.8}>
            <SiHappycow size={30} style={{ color: 'primary.contrastText' }} />
            <Typography variant="h5" sx={{ fontWeight: { xs: 500, sm: 600, md: 700 }, letterSpacing: 1.5 }}>Nirmala Farms</Typography>
        </Stack>
    )
}

export default Logo