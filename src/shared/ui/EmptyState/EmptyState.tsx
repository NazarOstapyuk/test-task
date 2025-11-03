import { Box, Typography } from '@mui/material';
import { SearchOff } from '@mui/icons-material';

interface EmptyStateProps {
    message?: string;
    description?: string;
}

export const EmptyState = ({
    message = 'Нічого не знайдено',
    description = 'Спробуйте змінити параметри пошуку',
}: EmptyStateProps) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 20px',
                textAlign: 'center',
            }}
        >
            <SearchOff
                sx={{
                    fontSize: '80px',
                    color: '#CAE0ED',
                    marginBottom: '20px',
                }}
            />
            <Typography
                variant="h6"
                fontWeight="600"
                color="text.primary"
                sx={{ marginBottom: '8px' }}
            >
                {message}
            </Typography>
            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ opacity: 0.7 }}
            >
                {description}
            </Typography>
        </Box>
    );
};
