import { Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { NotFoundContainer } from './NotFoundPageStyles';

export const NotFoundPage = () => {
    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate('/');
    };

    return (
        <NotFoundContainer>
            <Typography variant="h1" fontSize="96px" fontWeight="700" color="primary.main">
                404
            </Typography>
            <Typography variant="h4" fontWeight="600" color="text.primary">
                Сторінка не знайдена
            </Typography>
            <Typography variant="body1" color="text.primary" sx={{ opacity: 0.8 }}>
                На жаль, сторінка, яку ви шукаєте, не існує
            </Typography>
            <Button
                variant="contained"
                size="large"
                onClick={handleGoHome}
                sx={{ marginTop: '16px' }}
            >
                Повернутися на головну
            </Button>
        </NotFoundContainer>
    );
};
