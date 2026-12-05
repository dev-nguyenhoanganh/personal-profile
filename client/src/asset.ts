// Prefix a public/ file with the deploy base path (e.g. /personal-profile/).
export const asset = (path: string) => import.meta.env.BASE_URL + path;
