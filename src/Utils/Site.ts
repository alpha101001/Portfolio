// Moving to another address later means changing only these two lines.
export const SITE_ORIGIN = "https://alpha101001.github.io";
export const BASE_PATH = "/Portfolio";

export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

/** Next.js adds the base path to <Link> only. Use this for plain <a> and <img>. */
export const withBasePath = (path: string) => `${BASE_PATH}${path}`;

/** Full address for metadata, structured data and the sitemap. */
export const absoluteUrl = (path = "/") => `${SITE_URL}${path}`;
