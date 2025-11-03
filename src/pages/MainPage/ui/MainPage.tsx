import { OperatorsTable } from '../../../entities/OperatorsTable';
import { Box, Typography } from '@mui/material';

const MainPage = () => {
    return (
        <Box>
            <Typography
                sx={{
                    marginBottom: '40px',
                    fontSize: '34px',
                }}
                color="text.primary"
            >
                Оператори
            </Typography>
            <OperatorsTable/>
        </Box>
    );
};
export default MainPage;

