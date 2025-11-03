import { useMemo, useState } from 'react';

export const useTablePagination = <T>(data: T[] | undefined, initialRowsPerPage = 10) => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

    const paginatedData = useMemo(() => {
        if (!data) return [];
        const start = page * rowsPerPage;
        const end = start + rowsPerPage;

        return data.slice(start, end);
    }, [data, page, rowsPerPage]);

    const handleChangePage = (_: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    return {
        page,
        rowsPerPage,
        paginatedData,
        handleChangePage,
        handleChangeRowsPerPage,
    };
};
