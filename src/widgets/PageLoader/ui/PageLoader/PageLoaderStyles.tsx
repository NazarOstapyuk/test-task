import { Box, styled } from '@mui/material';

export const PageLoaderContainer = styled(Box)({
    minHeight: 'calc(100vh - 50px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexGrow: 1,
});
