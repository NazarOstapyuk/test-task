import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    typography: {
        fontFamily: "'Rubik', system-ui, Avenir, Helvetica, Arial, sans-serif",
    },
    palette: {
        text: {
            primary: '#292424',
        },
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    padding: '24px',
                },
            },
        },
    },
});
