// Vite resolves BASE_URL for both the user site and optional project subpaths.
export const siteUrl = (path = ""): string => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
