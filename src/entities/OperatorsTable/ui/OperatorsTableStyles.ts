import { styled, TableCell, tableCellClasses } from '@mui/material';

export const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: 'white',
        color: theme.palette.text.primary,
        fontWeight: 500,
        fontSize: '14px',
        borderBottom: '1px solid #CAE0ED',
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: '14px',
        color: theme.palette.text.primary,
        borderBottom: '1px solid #CAE0ED',
    },
}));
