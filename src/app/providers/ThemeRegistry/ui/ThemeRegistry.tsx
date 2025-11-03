import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from '../../../../shared/config/theme/theme.ts';
import type { ReactNode } from 'react';

 const ThemeRegistry = ({ children }: { children: ReactNode }) => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
};
export default ThemeRegistry;