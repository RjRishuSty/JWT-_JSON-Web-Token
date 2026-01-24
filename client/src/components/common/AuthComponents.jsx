import { TextField, InputAdornment, Button, styled } from '@mui/material';

export const StyledInput = styled(TextField)(({ theme }) => ({
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: '#F7F9FC',
        '& fieldset': {
            borderColor: 'transparent',
        },
        '&:hover fieldset': {
            borderColor: theme.palette.primary.light,
        },
        '&.Mui-focused fieldset': {
            borderColor: theme.palette.primary.main,
        },
    },
}));

export const AuthButton = styled(Button)(({ theme }) => ({
    borderRadius: '12px',
    padding: '12px 0',
    fontWeight: 700,
    textTransform: 'none',
    fontSize: '1rem',
    boxShadow: '0 4px 14px 0 rgba(0,118,255,0.39)',
    transition: '0.2s transform ease-in-out',
    '&:hover': {
        transform: 'translateY(-2px)',
    },
}));
