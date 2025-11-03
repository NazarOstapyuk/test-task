import { useMemo, useState } from 'react';

export const useTableSort = <T extends Record<string, any>>(data: T[] | undefined) => {
    const [sortField, setSortField] = useState<keyof T | null>(null);
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

    const handleSort = (field: keyof T) => {
        setSortField((prevField) => {
            if (prevField !== field) {
                setSortOrder('asc');

                return field;
            }
            if (sortOrder === 'asc') {
                setSortOrder('desc');

                return field;
            }
            setSortOrder('asc');

            return null;
        });
    };

    const sortedData = useMemo(() => {
        if (!data) return [];
        if (!sortField) return data;

        return [...data].sort((a, b) => {
            const aValue = a[sortField];
            const bValue = b[sortField];

            const aIsNumeric = typeof aValue === 'string' && !isNaN(Number(aValue));
            const bIsNumeric = typeof bValue === 'string' && !isNaN(Number(bValue));

            if (aIsNumeric && bIsNumeric) {
                const aNum = Number(aValue);
                const bNum = Number(bValue);

                return sortOrder === 'asc' ? aNum - bNum : bNum - aNum;
            }

            if (typeof aValue === 'string' && typeof bValue === 'string') {
                return sortOrder === 'asc'
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            }

            if (typeof aValue === 'number' && typeof bValue === 'number') {
                return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
            }

            if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
                return sortOrder === 'asc'
                    ? Number(aValue) - Number(bValue)
                    : Number(bValue) - Number(aValue);
            }

            return 0;
        });
    }, [data, sortField, sortOrder]);

    return {
        sortedData,
        sortField,
        sortOrder,
        handleSort,
    };
};
