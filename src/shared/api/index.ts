import axios from 'axios';
import { toast } from 'react-toastify';
import type { IColumn, IOperator } from '../../entities/OperatorsTable/model/types';

const API_TOKEN = import.meta.env.VITE_API_TOKEN;
const api = axios.create({
    baseURL: `https://${API_TOKEN}.mockapi.io/api/`,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const operators_api = {
    getAllOperators: async () => {
        return (await api.get<IOperator[]>('operator')).data;
    },
    getColumns: async () => {
        return (await api.get<IColumn[]>('operatorAddon')).data;
    },
};

api.interceptors.response.use(
    response => {
        return response;
    },
    error => {
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    toast.error('Помилка на стороні клієнта: ' + error.response.data);
                    break;
                case 500:
                    toast.error('Помилка сервера: Щось пішло не так!');
                    break;
                default:
                    toast.error(error.response.data.message || 'Сталася помилка');
            }
        } else if (error.request) {
            toast.error('Помилка мережі: Запит було зроблено, але відповіді не отримано');
        } else {
            toast.error('Помилка: ' + error.message);
        }

        return Promise.reject(error);
    }
);
