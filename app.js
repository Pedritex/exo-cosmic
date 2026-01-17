// ===========================
// State Management
// ===========================
let currentUser = null;
let selectedCharacter = null;

// ===========================
// DOM Elements
// ===========================
const elements = {
    charactersGrid: document.getElementById('charactersGrid'),
    loginBtn: document.getElementById('loginBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    userInfo: document.getElementById('userInfo'),
    userName: document.getElementById('userName'),
    characterModal: document.getElementById('characterModal'),
    modalClose: document.getElementById('modalClose'),
    selectCharacterBtn: document.getElementById('selectCharacterBtn'),
    notification: document.getElementById('notification'),
    notificationMessage: document.getElementById('notificationMessage')
};

// ===========================
// Initialization
// ===========================
// Esperar a que init.js haya inicializado Supabase
window.addEventListener('exocosmicReady', async () => {
    console.log('🎮 Exo-Cosmic listo para jugar');

    // Verificar sesión actual
    await checkUserSession();

    // Renderizar personajes
    renderCharacters();

    // Event listeners
    setupEventListeners();

    // Generar imágenes de personajes
    await generateCharacterImages();
});

// ===========================
// Authentication Functions
// ===========================
async function checkUserSession() {
    try {
        const { data: { session }, error } = await supabaseClient.auth.getSession();

        if (error) {
            console.error('Error al verificar sesión:', error);
            return;
        }

        if (session) {
            currentUser = session.user;
            updateUIForLoggedInUser();
        } else {
            updateUIForLoggedOutUser();
        }
    } catch (error) {
        console.error('Error en checkUserSession:', error);
    }
}

async function handleLogin() {
    try {
        const { data, error } = await supabaseClient.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin
            }
        });

        if (error) {
            showNotification('Error al iniciar sesión: ' + error.message, 'error');
            console.error('Error de login:', error);
        }
    } catch (error) {
        console.error('Error en handleLogin:', error);
        showNotification('Error al iniciar sesión', 'error');
    }
}

async function handleLogout() {
    try {
        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            console.error('Error al cerrar sesión:', error);
            showNotification('Error al cerrar sesión', 'error');
            return;
        }

        currentUser = null;
        updateUIForLoggedOutUser();
        showNotification('Sesión cerrada exitosamente', 'success');
    } catch (error) {
        console.error('Error en handleLogout:', error);
    }
}

function updateUIForLoggedInUser() {
    elements.loginBtn.classList.add('hidden');
    elements.userInfo.classList.remove('hidden');
    elements.userName.textContent = currentUser.user_metadata?.name || currentUser.email;
}

function updateUIForLoggedOutUser() {
    elements.loginBtn.classList.remove('hidden');
    elements.userInfo.classList.add('hidden');
}

// ===========================
// Character Rendering
// ===========================
function renderCharacters() {
    elements.charactersGrid.innerHTML = '';

    CHARACTERS_DATA.forEach(character => {
        const card = createCharacterCard(character);
        elements.charactersGrid.appendChild(card);
    });
}

function createCharacterCard(character) {
    const card = document.createElement('div');
    card.className = 'character-card';
    card.dataset.characterId = character.id;

    // Calcular promedio de stats para mostrar
    const avgStat = Math.round(
        (character.stats.strength + character.stats.speed +
            character.stats.defense + character.stats.energy) / 4
    );

    card.innerHTML = `
        <div class="character-image">
            <img src="${character.imageUrl}" alt="${character.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22250%22%3E%3Crect fill=%22%23${getColorForCharacter(character.id)}%22 width=%22300%22 height=%22250%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${character.name}%3C/text%3E%3C/svg%3E'">
        </div>
        <h3 class="character-name">${character.name}</h3>
        <p class="character-class">${character.class}</p>
        <p class="character-preview">${character.preview}</p>
        <div class="character-quick-stats">
            <div class="quick-stat">
                <span class="quick-stat-value">${character.stats.strength}</span>
                <span class="quick-stat-label">Fuerza</span>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-value">${character.stats.speed}</span>
                <span class="quick-stat-label">Velocidad</span>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-value">${avgStat}</span>
                <span class="quick-stat-label">Total</span>
            </div>
        </div>
    `;

    card.addEventListener('click', () => openCharacterModal(character));

    return card;
}

function getColorForCharacter(id) {
    const colors = ['8A2BE2', '00BFFF', 'FF1493', '00FF7F', 'FF6347', '9370DB'];
    return colors[id % colors.length];
}

// ===========================
// Modal Functions
// ===========================
function openCharacterModal(character) {
    selectedCharacter = character;

    // Actualizar contenido del modal
    document.getElementById('modalCharacterImage').src = character.imageUrl;
    document.getElementById('modalCharacterImage').alt = character.name;
    document.getElementById('modalCharacterName').textContent = character.name;
    document.getElementById('modalCharacterClass').textContent = character.class;
    document.getElementById('modalCharacterDescription').textContent = character.description;

    // Actualizar stats
    document.getElementById('modalStatStrength').style.width = character.stats.strength + '%';
    document.getElementById('modalStatSpeed').style.width = character.stats.speed + '%';
    document.getElementById('modalStatDefense').style.width = character.stats.defense + '%';
    document.getElementById('modalStatEnergy').style.width = character.stats.energy + '%';

    // Actualizar habilidades
    const abilitiesList = document.getElementById('modalAbilitiesList');
    abilitiesList.innerHTML = '';
    character.abilities.forEach(ability => {
        const li = document.createElement('li');
        li.textContent = ability;
        abilitiesList.appendChild(li);
    });

    // Mostrar modal
    elements.characterModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCharacterModal() {
    elements.characterModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    selectedCharacter = null;
}

// ===========================
// Character Selection
// ===========================
async function selectCharacter() {
    if (!currentUser) {
        showNotification('Por favor, inicia sesión para seleccionar un personaje', 'error');
        closeCharacterModal();
        return;
    }

    if (!selectedCharacter) {
        showNotification('No hay personaje seleccionado', 'error');
        return;
    }

    try {
        // Guardar selección en Supabase
        const { data, error } = await supabaseClient
            .from('character_selections')
            .insert([
                {
                    user_id: currentUser.id,
                    user_email: currentUser.email,
                    user_name: currentUser.user_metadata?.name || currentUser.email,
                    character_id: selectedCharacter.id,
                    character_name: selectedCharacter.name,
                    character_class: selectedCharacter.class,
                    selected_at: new Date().toISOString()
                }
            ])
            .select();

        if (error) {
            console.error('Error al guardar selección:', error);
            showNotification('Error al guardar la selección: ' + error.message, 'error');
            return;
        }

        console.log('✅ Selección guardada:', data);
        showNotification(
            `¡${selectedCharacter.name} ha sido seleccionado! Tu elección ha sido guardada.`,
            'success'
        );

        // Guardar ID antes de cerrar el modal
        const characterId = selectedCharacter.id;
        closeCharacterModal();

        // Efecto visual en la tarjeta seleccionada
        highlightSelectedCharacter(characterId);

    } catch (error) {
        console.error('Error en selectCharacter:', error);
        showNotification('Error al seleccionar personaje', 'error');
    }
}

function highlightSelectedCharacter(characterId) {
    // Remover highlight previo
    document.querySelectorAll('.character-card').forEach(card => {
        card.style.borderColor = 'transparent';
    });

    // Agregar highlight al seleccionado
    const selectedCard = document.querySelector(`[data-character-id="${characterId}"]`);
    if (selectedCard) {
        selectedCard.style.borderColor = 'var(--success-color)';
        selectedCard.style.boxShadow = '0 0 30px rgba(0, 255, 127, 0.5)';
    }
}

// ===========================
// Notification System
// ===========================
function showNotification(message, type = 'success') {
    elements.notificationMessage.textContent = message;

    // Cambiar color del borde según el tipo
    if (type === 'error') {
        elements.notification.style.borderColor = 'var(--danger-color)';
        elements.notification.querySelector('.notification-icon').style.color = 'var(--danger-color)';
    } else {
        elements.notification.style.borderColor = 'var(--success-color)';
        elements.notification.querySelector('.notification-icon').style.color = 'var(--success-color)';
    }

    elements.notification.classList.remove('hidden');

    // Auto-ocultar después de 4 segundos
    setTimeout(() => {
        elements.notification.classList.add('hidden');
    }, 4000);
}

// ===========================
// Event Listeners Setup
// ===========================
function setupEventListeners() {
    elements.loginBtn.addEventListener('click', handleLogin);
    elements.logoutBtn.addEventListener('click', handleLogout);
    elements.modalClose.addEventListener('click', closeCharacterModal);
    elements.selectCharacterBtn.addEventListener('click', selectCharacter);

    // Cerrar modal al hacer clic fuera
    elements.characterModal.addEventListener('click', (e) => {
        if (e.target === elements.characterModal) {
            closeCharacterModal();
        }
    });

    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !elements.characterModal.classList.contains('hidden')) {
            closeCharacterModal();
        }
    });

    // Listener para cambios de autenticación
    supabaseClient.auth.onAuthStateChange((event, session) => {
        console.log('Auth state changed:', event);
        if (event === 'SIGNED_IN') {
            currentUser = session.user;
            updateUIForLoggedInUser();
            showNotification('¡Bienvenido, ' + (currentUser.user_metadata?.name || 'Jugador') + '!', 'success');
        } else if (event === 'SIGNED_OUT') {
            currentUser = null;
            updateUIForLoggedOutUser();
        }
    });
}

// ===========================
// Character Images Generation
// ===========================
async function generateCharacterImages() {
    // Esta función se puede usar para generar imágenes con IA
    // Por ahora, usaremos placeholders SVG que ya están en el HTML
    console.log('📸 Imágenes de personajes listas (usando placeholders)');
}

// ===========================
// Utility Functions
// ===========================
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ===========================
// Export for debugging
// ===========================
window.gameDebug = {
    currentUser: () => currentUser,
    selectedCharacter: () => selectedCharacter,
    characters: CHARACTERS_DATA,
    testNotification: (msg, type) => showNotification(msg, type)
};
