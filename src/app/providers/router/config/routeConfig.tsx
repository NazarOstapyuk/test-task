import { AppRoutes, type AppRouteValue, getRouteMain } from '../../../../shared/const/router';
import { MainPage } from '../../../../pages/MainPage';
import { NotFoundPage } from '../../../../pages/NotFoundPage';

export const routeConfig: Record<AppRouteValue, any> = {
    [AppRoutes.MAIN]: {
        path: getRouteMain(),
        element: <MainPage />,
    },
    [AppRoutes.NOT_FOUND]: {
        path: '*',
        element: <NotFoundPage />,
    },
};
