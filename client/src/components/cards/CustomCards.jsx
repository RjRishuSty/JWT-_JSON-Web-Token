import { Card, Typography } from '@mui/material'
import React from 'react'
import HeroCardContent from './cardContents/HeroCardContent';

const CustomCards = ({ useIn, data }) => {
    const heroCards = useIn === 'heroSection';

    const handleRenderCard = () => {
        switch (useIn) {
            case 'heroSection':
                return (
                    <HeroCardContent title={data.title} subtitle={data.subtitle} icon={data.icon} />
                )
            case 'service':
                return (
                    <Typography>Service</Typography>
                )

            default:
                return (<Typography>Please provide me where to use it.</Typography>)
        }
    }
    return (
        <Card
            sx={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '24px',
                p: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                width: '100%',
                border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
        >
            {handleRenderCard()}
        </Card>

    )
}

export default CustomCards