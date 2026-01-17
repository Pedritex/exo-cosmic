// Supabase Configuration
// Credenciales de Supabase configuradas
window.SUPABASE_URL = 'https://bsnckdxabgercyzxeylo.supabase.co';
window.SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzbmNrZHhhYmdlcmN5enhleWxvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg2NDI4NzMsImV4cCI6MjA4NDIxODg3M30.5juSmqkB0q7astqCZ2aco5y_m5_UC5V8k0aM_MaEpM4';


// Datos de personajes del juego
const CHARACTERS_DATA = [
    {
        id: 1,
        name: 'Nova Striker',
        class: 'Guerrero Cósmico',
        description: 'Un guerrero legendario forjado en las estrellas más antiguas del universo. Nova Striker domina el arte del combate cuerpo a cuerpo y puede canalizar la energía estelar para devastar a sus enemigos.',
        preview: 'Maestro del combate cercano con habilidades de energía estelar.',
        stats: {
            strength: 95,
            speed: 75,
            defense: 80,
            energy: 70
        },
        abilities: [
            'Golpe Estelar: Inflige daño masivo con energía concentrada',
            'Escudo de Plasma: Crea una barrera protectora temporal',
            'Furia Nova: Aumenta el daño en un 50% durante 10 segundos'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Quantum Sage',
        class: 'Hechicero Dimensional',
        description: 'Un sabio que ha trascendido las leyes de la física tradicional. Quantum Sage manipula las dimensiones y el tiempo mismo, creando paradojas que confunden y destruyen a sus adversarios.',
        preview: 'Manipulador del espacio-tiempo con poderes dimensionales.',
        stats: {
            strength: 50,
            speed: 85,
            defense: 60,
            energy: 100
        },
        abilities: [
            'Fisura Dimensional: Abre portales que teletransportan aliados',
            'Paradoja Temporal: Ralentiza el tiempo para los enemigos',
            'Explosión Cuántica: Daño en área masivo con efecto de confusión'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Void Assassin',
        class: 'Cazador de las Sombras',
        description: 'Nacido en la oscuridad del vacío interestelar, este asesino silencioso se mueve entre las sombras con una velocidad sobrenatural. Sus ataques son precisos, letales y casi imposibles de detectar.',
        preview: 'Asesino sigiloso con velocidad y precisión mortales.',
        stats: {
            strength: 70,
            speed: 100,
            defense: 55,
            energy: 75
        },
        abilities: [
            'Paso Sombrío: Se vuelve invisible durante 5 segundos',
            'Golpe Crítico: 300% de daño en ataques por la espalda',
            'Marca de Muerte: El próximo ataque elimina al objetivo instantáneamente'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bcc0?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Titan Defender',
        class: 'Guardián Galáctico',
        description: 'Un coloso imparable que protege a los inocentes con su armadura impenetrable. Titan Defender es la última línea de defensa contra las fuerzas del caos, capaz de absorber cantidades masivas de daño.',
        preview: 'Tanque indestructible con habilidades de protección.',
        stats: {
            strength: 85,
            speed: 50,
            defense: 100,
            energy: 65
        },
        abilities: [
            'Bastión Inquebrantable: Reduce el daño recibido en un 70%',
            'Provocación Cósmica: Obliga a los enemigos a atacarlo',
            'Onda de Choque: Empuja y aturde a todos los enemigos cercanos'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1518364538800-6bcd3c2ad05e?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 5,
        name: 'Celestial Healer',
        class: 'Sanadora Divina',
        description: 'Bendecida por las entidades cósmicas más antiguas, Celestial Healer canaliza la energía vital del universo para sanar heridas y purificar corrupciones. Su presencia en el campo de batalla puede cambiar el curso de cualquier batalla.',
        preview: 'Sanadora suprema con poderes de purificación.',
        stats: {
            strength: 45,
            speed: 70,
            defense: 65,
            energy: 95
        },
        abilities: [
            'Luz Restauradora: Cura al 50% de vida a todos los aliados',
            'Bendición Celestial: Inmunidad a efectos negativos por 8 segundos',
            'Resurrección: Revive a un aliado caído con el 100% de vida'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 6,
        name: 'Cyber Gunner',
        class: 'Francotirador Tecnológico',
        description: 'Un experto en armamento de alta tecnología que combina precisión quirúrgica con poder de fuego devastador. Sus modificaciones cibernéticas le permiten calcular trayectorias imposibles y ejecutar disparos perfectos.',
        preview: 'Francotirador de largo alcance con tecnología avanzada.',
        stats: {
            strength: 65,
            speed: 80,
            defense: 60,
            energy: 80
        },
        abilities: [
            'Disparo Perforante: Atraviesa múltiples enemigos en línea',
            'Torreta Automática: Despliega una torreta que ataca automáticamente',
            'Sobrecarga de Sistema: Aumenta la velocidad de ataque en un 100%'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1533979841647-7973715e449a?q=80&w=800&auto=format&fit=crop'
    }
];

// Exportar para uso global
window.CHARACTERS_DATA = CHARACTERS_DATA;

console.log('✅ Configuración cargada:', CHARACTERS_DATA.length, 'personajes disponibles');
