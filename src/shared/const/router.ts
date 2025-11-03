export const AppRoutes = {
    MAIN: 'main',
    NOT_FOUND: 'not_found',
} as const;

export type AppRouteKey = keyof typeof AppRoutes;
export type AppRouteValue = typeof AppRoutes[AppRouteKey];

export const getRouteMain = () => '/';
