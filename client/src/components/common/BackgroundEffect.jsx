import { Box } from '@mui/material'
import React from 'react'

const BackgroundEffect = ({ addShadow }) => {
    return (

        <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `rgba(0,0,0,0.${addShadow})`
        }} />
    )
}

export default BackgroundEffect