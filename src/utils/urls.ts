export const LIVE = false;
const EXPO_URL = 'http://10.191.26.170:8000'
export const SITE_URL = LIVE ? '' : 'http://localhost:3000';
export const API_BASE_URL = LIVE ? '' : `${EXPO_URL}/api/v1`;
export const IMAGE_BASE_URL = LIVE ? '' : `${EXPO_URL}/`;


export const API_ENDPOINTS = {
    // Auth
    AUTH_LOGIN: '/site/auth/login',
    AUTH_REGISTER: '/site/auth/register',

}

const URLS = {
    SITE_URL,
    API_BASE_URL,
    IMAGE_BASE_URL,
    API_ENDPOINTS
};