import { useQuery } from '@tanstack/react-query';
import { operators_api } from '../../../api';

export const useGetColumns = () => {
   return useQuery({
        queryKey: ['columns'],
        queryFn: () => operators_api.getColumns(),
    });
};

export const useGetAllOperators = () => {
    return useQuery({
        queryKey: ['allOperators'],
        queryFn: () => operators_api.getAllOperators(),
    });
};

