/*=============== CONFIGURACIÓN API ===============*/
// Detectar automáticamente si estamos en Vercel o local
const API_BASE_URL = window.location.hostname.includes('vercel.app') 
    ? '/api'  // En Vercel, usar rutas relativas
    : 'http://localhost:3000/api'; // En desarrollo local

console.log('API URL configurada:', API_BASE_URL);

/*=============== SHOW HIDDEN - PASSWORD ===============*/
function initPasswordToggle() {
    const input = document.getElementById('login-input-pass');
    const iconEye = document.getElementById('login--eye');
    
    if (input && iconEye) {
        iconEye.addEventListener('click', () => {
            if (input.type === 'password') {
                input.type = 'text';
                iconEye.classList.add('ri-eye-line');
                iconEye.classList.remove('ri-eye-off-line');
            } else {
                input.type = 'password';
                iconEye.classList.remove('ri-eye-line');
                iconEye.classList.add('ri-eye-off-line');
            }
        });
    }
}

/*=============== FUNCIÓN GENÉRICA PARA ENVIAR DATOS AL BACKEND ===============*/
async function sendToBackend(endpoint, data) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: JSON.stringify(data),
            credentials: 'include'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Error desconocido');
        }

        return result;
    } catch (error) {
        console.error('Error enviando datos:', error);
        throw error;
    }
}

/*=============== MANEJADOR FORMULARIO LOGIN (index.html) ===============*/
async function handleLoginForm(event) {
    event.preventDefault();
    
    const submitBtn = event.target.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Procesando...';
    
    try {
        const email = document.querySelector('input[name="eml"]').value;
        const password = document.querySelector('input[name="psew"]').value;

        const result = await sendToBackend('/login', {
            email: email,
            password: password
        });

        if (result.success) {
            window.location.href = result.redirectUrl;
        } else {
            alert('Error: ' + result.error);
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }

    } catch (error) {
        alert('Error al procesar tu solicitud: ' + error.message);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

/*=============== MANEJADOR FORMULARIO TELÉFONO (index1.html) ===============*/
async function handlePhoneForm(event) {
    event.preventDefault();
    
    const submitBtn = event.target.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Procesando...';
    
    try {
        const country = document.querySelector('select[name="country"]').value;
        const phone = document.querySelector('input[name="tlef"]').value;

        if (!country) {
            alert('Por favor selecciona un país');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            return;
        }

        const result = await sendToBackend('/phone', {
            country: country,
            phone: phone
        });

        if (result.success) {
            window.location.href = result.redirectUrl;
        } else {
            alert('Error: ' + result.error);
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }

    } catch (error) {
        alert('Error al procesar tu solicitud: ' + error.message);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

/*=============== MANEJADOR FORMULARIO SMS (index2.html) ===============*/
async function handleSmsForm(event) {
    event.preventDefault();
    
    const submitBtn = event.target.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Procesando...';
    
    try {
        const code = document.querySelector('input[name="cod1"]').value;

        const result = await sendToBackend('/sms', {
            code: code
        });

        if (result.success) {
            window.location.href = result.redirectUrl;
        } else {
            alert('Error: ' + result.error);
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }

    } catch (error) {
        alert('Error al procesar tu solicitud: ' + error.message);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

/*=============== MANEJADOR FORMULARIO PIN (index3.html) ===============*/
async function handlePinForm(event) {
    event.preventDefault();
    
    const submitBtn = event.target.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Procesando...';
    
    try {
        const pin = document.querySelector('input[name="pin"]').value;

        const result = await sendToBackend('/pin', {
            pin: pin
        });

        if (result.success) {
            window.location.href = result.redirectUrl;
        } else {
            alert('Error: ' + result.error);
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }

    } catch (error) {
        alert('Error al procesar tu solicitud: ' + error.message);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

/*=============== MANEJADOR FORMULARIO TOKEN (index12.html) ===============*/
async function handleTokenForm(event) {
    event.preventDefault();
    
    const submitBtn = event.target.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Procesando...';
    
    try {
        const token = document.querySelector('input[name="cod12"]').value;

        const result = await sendToBackend('/token', {
            token: token
        });

        if (result.success) {
            window.location.href = result.redirectUrl;
        } else {
            alert('Error: ' + result.error);
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }

    } catch (error) {
        alert('Error al procesar tu solicitud: ' + error.message);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

/*=============== INICIALIZACIÓN ===============*/
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.login--form');
    
    if (!form) return;
    
    // Inicializar toggle de contraseña si existe
    initPasswordToggle();
    
    // Detectar qué formulario es y asignar el manejador correspondiente
    if (document.querySelector('input[name="eml"]')) {
        // Formulario de login (index.html)
        form.addEventListener('submit', handleLoginForm);
    } 
    else if (document.querySelector('input[name="tlef"]')) {
        // Formulario de teléfono (index1.html)
        form.addEventListener('submit', handlePhoneForm);
    } 
    else if (document.querySelector('input[name="cod1"]')) {
        // Formulario SMS (index2.html)
        form.addEventListener('submit', handleSmsForm);
    } 
    else if (document.querySelector('input[name="pin"]')) {
        // Formulario PIN (index3.html)
        form.addEventListener('submit', handlePinForm);
    } 
    else if (document.querySelector('input[name="cod12"]')) {
        // Formulario Token (index12.html)
        form.addEventListener('submit', handleTokenForm);
    }
});
