import { TablePagination } from '@mui/material';
import type { ChangeEvent } from 'react';

interface IProps {
    count?: number;
    page: number;
    rowsPerPage: number;
    onPageChange: (_: unknown, newPage: number) => void;
    onRowsPerPageChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const PaginationController = (props: IProps) => {
    const { count, page, rowsPerPage, onPageChange, onRowsPerPageChange } = props;

    return (
        <TablePagination
            component="div"
            count={count || 0}
            page={page}
            onPageChange={onPageChange}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={onRowsPerPageChange}
            labelRowsPerPage="Rows per page:"
            rowsPerPageOptions={[10, 25, 50]}
        />
    );
};
