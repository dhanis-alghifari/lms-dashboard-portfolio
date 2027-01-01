// Anything other than an explicit "api" keeps the dashboard on sample data.
export const isApiMode = import.meta.env.VITE_DATA_SOURCE === 'api';
