import { Paper, Table, TableBody, TableContainer, TableHead, Box } from '@mui/material';
import { useState, useMemo } from 'react';
import OperatorsTableRow from './OperatorsTableRow.tsx';
import { SkeletonData } from '../../../shared/ui/SkeletonData';
import OperatorsTableHeader from './OperatorsTableHeader.tsx';
import {
    useGetAllOperators,
    useGetColumns,
} from '../../../shared/lib/hooks/timeTableHooks/queriesTimeTableHooks.ts';
import type { IOperator } from '../model/types';
import { PaginationController } from '../../../shared/ui/PaginationController';
import { useTableSort } from '../../../shared/lib/hooks/useTableSort/useTableSort.ts';
import { useTablePagination } from '../../../shared/lib/hooks/useTablePagination/useTablePagination.ts';
import { SearchInput } from '../../../shared/ui/SearchInput';
import { EmptyState } from '../../../shared/ui/EmptyState';

export const OperatorsTable = () => {
    const { data: operators, isLoading: isLoadingOperators } = useGetAllOperators();
    const { data: columns, isLoading: isLoadingColumns } = useGetColumns();
    const [searchTerm, setSearchTerm] = useState('');

    const dataLoading = isLoadingOperators || isLoadingColumns;

    const filteredOperators = useMemo(() => {
        if (!operators) return [];
        if (!searchTerm.trim()) return operators;

        return operators.filter((operator: IOperator) =>
            operator.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [operators, searchTerm]);

    const { sortedData: sortedOperators, sortField, sortOrder, handleSort } = useTableSort<IOperator>(filteredOperators);

    const {
        page,
        rowsPerPage,
        paginatedData: paginatedOperators,
        handleChangePage,
        handleChangeRowsPerPage,
    } = useTablePagination(sortedOperators, 10);

    const hasNoResults = !dataLoading && filteredOperators.length === 0;

    return (
        <Paper>
            <Box sx={{ p: 2 }}>
                <SearchInput
                    value={searchTerm}
                    onChange={setSearchTerm}
                />
            </Box>

            {hasNoResults ? (
                <EmptyState />
            ) : (
                <>
                    <TableContainer>
                        <Table stickyHeader>
                            <TableHead>
                                {!dataLoading ? (
                                    <OperatorsTableHeader
                                        columns={columns}
                                        sortField={sortField}
                                        sortOrder={sortOrder}
                                        onSort={handleSort}
                                    />
                                ) : (
                                    <SkeletonData columns={columns?.length || 10} rows={1} />
                                )}
                            </TableHead>

                            <TableBody>
                                {!dataLoading ? (
                                    paginatedOperators.map((operator: IOperator) => (
                                        <OperatorsTableRow
                                            columns={columns}
                                            operator={operator}
                                            key={operator.id}
                                        />
                                    ))
                                ) : (
                                    <SkeletonData
                                        columns={columns?.length || 10}
                                        rows={paginatedOperators?.length || 10}
                                    />
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {!dataLoading && (
                        <PaginationController
                            count={filteredOperators?.length || 0}
                            page={page}
                            rowsPerPage={rowsPerPage}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                        />
                    )}
                </>
            )}
        </Paper>
    );
};
