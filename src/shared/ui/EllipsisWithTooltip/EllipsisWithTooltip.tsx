import { useEffect, useRef, useState } from 'react';
import { Box, Tooltip } from '@mui/material';

export const EllipsisWithTooltip = ({ text, maxWidth = 378 }: { text: string; maxWidth?: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isOverflowed, setIsOverflowed] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (el) {
            setIsOverflowed(el.scrollWidth > el.clientWidth);
        }
    }, [text]);

    const content = (
        <Box
            ref={ref}
    sx={{
        maxWidth,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            cursor: isOverflowed ? 'pointer' : 'default',
    }}
>
    {text}
    </Box>
);

    return isOverflowed ? (
        <Tooltip title={text} arrow>
        {content}
        </Tooltip>
    ) : (
        content
    );
};