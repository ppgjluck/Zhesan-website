/** 加上部署子路徑（GitHub Pages 會是 /Zhesan-website），站內連結一律用這個 */
export const u = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
