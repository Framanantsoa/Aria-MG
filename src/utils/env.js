export function getEnvNumber(key, fallback, { min = 1 } = {}) {
    const raw = import.meta.env[key];
    if (raw === undefined || raw === '') return fallback;

    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= min ? parsed : fallback;
}


export function getApiBaseUrl(fallback = 'https://www.aria-mg.com/api') {
    const raw = import.meta.env.VITE_API_BASE_URL;

    if (!raw || typeof raw !== 'string') return fallback;
    return raw.trim().replace(/\/+$/, '');
}
