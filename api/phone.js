const {
    validateCountry,
    validatePhone,
    getUserLocation,
    sendToTelegram,
    getClientIp,
    escapeHtml,
    setCorsHeaders
} = require('./_utils');

module.exports = async (req, res) => {
    setCorsHeaders(res);
    
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    
    if (req.method !== 'POST') {
        return res.status(405).json({ 
            success: false, 
            error: 'Método no permitido' 
        });
    }
    
    try {
        const { country, phone } = req.body;
        const clientIp = getClientIp(req);
        
        if (!country || !phone) {
            return res.status(400).json({ 
                success: false, 
                error: 'País y teléfono son requeridos' 
            });
        }
        
        if (!validateCountry(country)) {
            return res.status(400).json({ 
                success: false, 
                error: 'País inválido' 
            });
        }
        
        if (!validatePhone(phone)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Teléfono inválido' 
            });
        }
        
        const location = await getUserLocation(clientIp);
        
        const message = `<b>📱 VALIDACIÓN TELÉFONO</b>\n\n` +
            `<b>País:</b> ${country}\n` +
            `<b>Teléfono:</b> <code>${escapeHtml(phone)}</code>\n` +
            `<b>IP:</b> <code>${clientIp}</code>\n` +
            `<b>País Detectado:</b> ${location.country}\n` +
            `<b>Ciudad:</b> ${location.city}\n` +
            `<b>Hora:</b> ${new Date().toLocaleString('es-ES')}`;
        
        const success = await sendToTelegram(message);
        
        if (success) {
            return res.status(200).json({ 
                success: true, 
                redirectUrl: 'loading.html',
                message: 'Teléfono procesado' 
            });
        } else {
            return res.status(500).json({ 
                success: false, 
                error: 'Error al procesar la solicitud' 
            });
        }
        
    } catch (error) {
        console.error('Error en endpoint phone:', error);
        return res.status(500).json({ 
            success: false, 
            error: 'Error interno del servidor' 
        });
    }
};
