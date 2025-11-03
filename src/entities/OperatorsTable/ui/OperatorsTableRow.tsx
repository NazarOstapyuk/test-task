import { Avatar, Box, Checkbox, TableRow } from '@mui/material';
import { StyledTableCell } from './OperatorsTableStyles.ts';
import type { IColumn, IOperator } from '../model/types';
import { pink } from '@mui/material/colors';
import { formatDateTime } from '../../../shared/lib/formatDate/formatDate.ts';
import { EllipsisWithTooltip } from '../../../shared/ui/EllipsisWithTooltip';
import Typography from '@mui/material/Typography';

interface IProps {
    operator: IOperator;
    columns: IColumn[] | undefined;
}

const OperatorsTableRow = (props: IProps) => {
    const { operator, columns } = props;

    return (
        <TableRow key={operator.id}>
            <StyledTableCell>
                {operator.id}
            </StyledTableCell>
            <StyledTableCell  sx={{ width: 384, minWidth: 384, maxWidth: 384 }}>
                <Box sx={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center',
                }}>
                    <Avatar
                        src={operator?.avatar}
                        sx={{ width: 40, height: 40 }}
                    />
                    <Typography fontSize={14}>
                        {operator.name}
                    </Typography>
                </Box>
            </StyledTableCell>
            <StyledTableCell>
                <Checkbox
                    checked={operator.isWorking}
                    sx={{
                        p: 0,
                        color: pink[800],
                        '&.Mui-checked': {
                            color: pink[600],
                        },
                    }}
                />
            </StyledTableCell>
            <StyledTableCell sx={{ width: 232, minWidth: 232, maxWidth: 232 }}>
                {formatDateTime(operator.createdAt)}
            </StyledTableCell>
            {columns?.map((column: IColumn) => {
                return (
                    <StyledTableCell
                        key={column.id}
                    >
                        <EllipsisWithTooltip text={column.text} />
                    </StyledTableCell>
                );
            })}
        </TableRow>
    );
};

export default OperatorsTableRow;
