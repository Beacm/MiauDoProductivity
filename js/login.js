// Login functionality for MiauDo
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const loginBtn = document.getElementById('login-btn');
    const loadingSpinner = document.getElementById('loading-spinner');
    const errorMessage = document.getElementById('error-message');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    
    // Configuración de la API
    const API_URL = 'http://localhost:8080/login';
    
    // Manejar el toggle de visibilidad de contraseña
    togglePasswordBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Cambiar el icono
        const icon = this.querySelector('i');
        if (type === 'text') {
            icon.className = 'fas fa-eye-slash';
            this.setAttribute('title', 'Ocultar contraseña');
        } else {
            icon.className = 'fas fa-eye';
            this.setAttribute('title', 'Mostrar contraseña');
        }
    });
    
    // Manejar el envío del formulario
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        
        // Validación básica
        if (!username || !password) {
            showError('Por favor, completa todos los campos');
            return;
        }
        
        // Mostrar estado de carga
        setLoadingState(true);
        
        try {
            console.log('Enviando credenciales:', { username, password });
            
            // Realizar la petición a la API
            const response = await fetch(API_URL, {
                method: 'POST',
                /*headers: {
                    'Content-Type': 'application/json',
                },*/
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });
            
            console.log('Respuesta recibida:', response);
            
            // Verificar si la respuesta es exitosa
            if (response.ok) {
                // Login exitoso - la API devuelve OK (200)
                console.log('Login exitoso - redirigiendo...');
                handleSuccessfulLogin();
            } else {
                // Error en el login
                let errorText = '';
                try {
                    const errorData = await response.json();
                    errorText = errorData.message || errorData.error || `Error ${response.status}`;
                } catch (parseError) {
                    errorText = await response.text() || `Error ${response.status}: ${response.statusText}`;
                }
                throw new Error(errorText);
            }
            
        } catch (error) {
            console.error('Error en el login:', error);
            
            // Mostrar mensaje de error específico
            if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
                showError('No se pudo conectar con el servidor. Verifica que la API esté ejecutándose en http://localhost:8080');
            } else {
                showError(error.message || 'Credenciales incorrectas. Por favor, verifica tu usuario y contraseña.');
            }
            
            setLoadingState(false);
        }
    });
    
    // Manejar login exitoso
    function handleSuccessfulLogin() {
        // Guardar información del usuario en localStorage
        localStorage.setItem('miaudo_user', JSON.stringify({
            username: document.getElementById('username').value,
            loggedIn: true,
            loginTime: new Date().toISOString()
        }));
        
        // Mostrar mensaje de éxito
        showSuccess('¡Inicio de sesión exitoso! Redirigiendo...');
        
        // Redirigir a la aplicación principal después de un breve delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
    
    // Mostrar estado de carga
    function setLoadingState(isLoading) {
        if (isLoading) {
            loginBtn.disabled = true;
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verificando...';
            loadingSpinner.style.display = 'flex';
            hideMessage();
        } else {
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Iniciar Sesión';
            loadingSpinner.style.display = 'none';
        }
    }
    
    // Mostrar mensaje de error
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.className = 'error-message';
        errorMessage.style.display = 'block';
        
        // Ocultar el mensaje después de 5 segundos
        setTimeout(() => {
            hideMessage();
        }, 5000);
    }
    
    // Mostrar mensaje de éxito
    function showSuccess(message) {
        errorMessage.textContent = message;
        errorMessage.className = 'success-message';
        errorMessage.style.display = 'block';
    }
    
    // Ocultar mensajes
    function hideMessage() {
        errorMessage.style.display = 'none';
    }
    
    // Auto-relleno para facilitar las pruebas (opcional, quitar en producción)
    function autoFillCredentials() {
        // Solo auto-rellenar si estamos en desarrollo/localhost
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            document.getElementById('username').value = 'bea';
            document.getElementById('password').value = 'be4rul3s';
        }
    }
    
    // Llamar a auto-relleno (opcional)
    autoFillCredentials();
    
    // Permitir enviar el formulario con Enter
    loginForm.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !loginBtn.disabled) {
            loginForm.dispatchEvent(new Event('submit'));
        }
    });
});