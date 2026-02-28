const axios = require('axios');

// Configuración desde variables de entorno
const TELEGRAM_CONFIG = {
    botToken: process.env.TELEGRAM_BOT_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID
};

const IPINFO_TOKEN = process.env.IPINFO_TOKEN;

/*=============== VALIDACIÓN DE DATOS ===============*/
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[0-9+\-\(\)\s]{7,20}$/;
    return phoneRegex.test(phone);
}

function validateCode(code) {
    return /^\d{6}$/.test(code);
}

function validateCountry(country) {
    return /^[A-Z+0-9]{1,5}$/.test(country);
}

/*=============== OBTENER UBICACIÓN ===============*/
async function getUserLocation(ip) {
    try {
        const response = await axios.get(`https://ipinfo.io/${ip}/json?token=${IPINFO_TOKEN}`);
        return {
            ip: ip,
            country: response.data.country || 'Desconocido',
            city: response.data.city || 'Desconocida',
            region: response.data.region || 'Desconocida'
        };
    } catch (error) {
        console.error('Error obteniendo ubicación:', error);
        return {
            ip: ip,
            country: 'Desconocido',
            city: 'Desconocida',
            region: 'Desconocida'
        };
    }
}

/*=============== ENVIAR A TELEGRAM ===============*/
async function sendToTelegram(message) {
    try {
        const response = await axios.post(
            `https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendMessage`,
            {
                chat_id: TELEGRAM_CONFIG.chatId,
                text: message,
                parse_mode: 'HTML'
            }
        );
        return response.data.ok;
    } catch (error) {
        console.error('Error enviando a Telegram:', error.message);
        return false;
    }
}

/*=============== OBTENER IP REAL ===============*/
function getClientIp(req) {
    return req.headers['x-forwarded-for']?.split(',')[0].trim() ||
           req.headers['x-real-ip'] ||
           req.connection?.remoteAddress ||
           'IP Desconocida';
}

/*=============== ESCAPE HTML ===============*/
function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe
        .toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/*=============== CORS HEADERS ===============*/
function setCorsHeaders(res) {
    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['*'];
    
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', allowedOrigins[0] || '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );
    
    return res;
}

module.exports = {
    validateEmail,
    validatePhone,
    validateCode,
    validateCountry,
    getUserLocation,
    sendToTelegram,
    getClientIp,
    escapeHtml,
    setCorsHeaders
};
