// ===========================
// Inicialización Global
// ===========================
// Este script se ejecuta primero y asegura que todo esté listo

console.log('🚀 Iniciando Exo-Cosmic...');

// Función para inicializar la aplicación cuando todo esté listo
function initializeApp() {
    // Verificar que Supabase esté cargado
    if (!window.supabase || !window.supabase.createClient) {
        console.error('❌ Error: La librería de Supabase no está cargada');
        return;
    }

    // Verificar que las configuraciones estén disponibles
    if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) {
        console.error('❌ Error: Configuración de Supabase no encontrada');
        return;
    }

    // Verificar que los datos de personajes estén disponibles
    if (!window.CHARACTERS_DATA) {
        console.error('❌ Error: Datos de personajes no encontrados');
        return;
    }

    // Inicializar cliente de Supabase
    window.supabaseClient = window.supabase.createClient(
        window.SUPABASE_URL,
        window.SUPABASE_ANON_KEY
    );

    console.log('✅ Supabase inicializado correctamente');
    console.log('✅ Personajes cargados:', window.CHARACTERS_DATA.length);

    // Disparar evento personalizado para que app.js sepa que puede iniciar
    const event = new CustomEvent('exocosmicReady');
    window.dispatchEvent(event);
}

// Esperar a que el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
