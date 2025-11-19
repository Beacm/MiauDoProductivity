// Main Application - Modificado para verificar login
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si el usuario está autenticado
    function checkAuthentication() {
        const userData = JSON.parse(localStorage.getItem('miaudo_user') || '{}');
        
        if (!userData.loggedIn) {
            // Redirigir al login si no está autenticado
            console.log('Usuario no autenticado, redirigiendo al login...');
            window.location.href = 'login.html';
            return false;
        }
        
        console.log('Usuario autenticado:', userData.username);
        return true;
    }
    
    // Si no está autenticado, salir
    if (!checkAuthentication()) {
        return;
    }
    
    // Continuar con la inicialización normal si está autenticado
    initializeApp();
});

function initializeApp() {
    updateTime();
    setInterval(updateTime, 60000);
    
    // Add event listeners for desktop icons
    document.querySelectorAll('.desktop-icon').forEach(icon => {
        icon.addEventListener('dblclick', function() {
            const app = this.getAttribute('data-app');
            openWindow(app);
        });
    });
    
    // Add event listener for search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            performSearch(e.target.value);
        });
    }
    
    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        const searchResults = document.getElementById('search-results');
        if (searchResults && !e.target.closest('.search-bar') && !e.target.closest('.search-results')) {
            searchResults.style.display = 'none';
        }
    });
    
    // Load sample data
    loadSampleData();
    
    // Agregar funcionalidad de logout si existe el botón
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
                localStorage.removeItem('miaudo_user');
                window.location.href = 'login.html';
            }
        });
    }
    
    console.log('MiauDo inicializado correctamente');
}