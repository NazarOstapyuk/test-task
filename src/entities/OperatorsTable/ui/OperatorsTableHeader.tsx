import { TableRow, TableSortLabel } from '@mui/material';
import { StyledTableCell } from './OperatorsTableStyles.ts';
import type { IColumn } from '../model/types';

interface IProps {
    columns: IColumn[] | undefined;
    sortField: string | null;
    sortOrder: 'asc' | 'desc' | null;
    onSort: (field: 'id' | 'name' | 'isWorking' | 'createdAt') => void;
}

const OperatorsTableHeader = ({
                                  columns,
                                  sortField,
                                  sortOrder,
                                  onSort,
                              }: IProps) => {
    return (
        <TableRow>
            <StyledTableCell>
                <TableSortLabel
                    active={sortField === 'id'}
                    direction={sortField === 'id' ? sortOrder || 'asc' : 'asc'}
                    onClick={() => onSort('id')}
                >
                    #
                </TableSortLabel>
            </StyledTableCell>

            <StyledTableCell  sx={{ width: 384, minWidth: 384, maxWidth: 384 }}>
                <TableSortLabel
                    active={sortField === 'name'}
                    direction={sortField === 'name' ? sortOrder || 'asc' : 'asc'}
                    onClick={() => onSort('name')}
                >
                    Користувач
                </TableSortLabel>
            </StyledTableCell>

            <StyledTableCell>
                <TableSortLabel
                    active={sortField === 'isWorking'}
                    direction={sortField === 'isWorking' ? sortOrder || 'asc' : 'asc'}
                    onClick={() => onSort('isWorking')}
                >
                    Працює
                </TableSortLabel>
            </StyledTableCell>

            <StyledTableCell sx={{ width: 232, minWidth: 232, maxWidth: 232 }}>
                <TableSortLabel
                    active={sortField === 'createdAt'}
                    direction={sortField === 'createdAt' ? sortOrder || 'asc' : 'asc'}
                    onClick={() => onSort('createdAt')}
                >
                    Дата / Час створення
                </TableSortLabel>
            </StyledTableCell>

            {columns?.map((column) => (
                <StyledTableCell key={column.id}>{column.fieldName}</StyledTableCell>
            ))}
        </TableRow>
    );
};

export default OperatorsTableHeader;
