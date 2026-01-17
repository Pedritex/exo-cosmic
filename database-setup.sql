-- ============================================
-- Script SQL para Supabase - Exo-Cosmic Game
-- ============================================
-- Este script crea la tabla para almacenar las selecciones de personajes
-- y configura las políticas de seguridad (Row Level Security)

-- Crear tabla para almacenar las selecciones de personajes
CREATE TABLE IF NOT EXISTS character_selections (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    user_email TEXT NOT NULL,
    user_name TEXT,
    character_id INTEGER NOT NULL,
    character_name TEXT NOT NULL,
    character_class TEXT NOT NULL,
    selected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE character_selections ENABLE ROW LEVEL SECURITY;

-- Política para permitir que los usuarios vean todas las selecciones
-- Esto permite crear rankings y estadísticas públicas
CREATE POLICY "Permitir lectura pública" 
ON character_selections
FOR SELECT 
USING (true);

-- Política para permitir que los usuarios autenticados inserten sus propias selecciones
CREATE POLICY "Permitir inserción autenticada" 
ON character_selections
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Política para permitir que los usuarios vean sus propias selecciones
CREATE POLICY "Permitir actualización propia" 
ON character_selections
FOR UPDATE 
USING (auth.uid() = user_id);

-- Índices para mejorar el rendimiento de las consultas
CREATE INDEX IF NOT EXISTS idx_character_selections_user_id 
ON character_selections(user_id);

CREATE INDEX IF NOT EXISTS idx_character_selections_created_at 
ON character_selections(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_character_selections_character_id 
ON character_selections(character_id);

-- Comentarios para documentación
COMMENT ON TABLE character_selections IS 'Almacena las selecciones de personajes de los usuarios en el juego Exo-Cosmic';
COMMENT ON COLUMN character_selections.user_id IS 'UUID del usuario de Supabase Auth';
COMMENT ON COLUMN character_selections.user_email IS 'Email del usuario';
COMMENT ON COLUMN character_selections.user_name IS 'Nombre del usuario (de Google OAuth)';
COMMENT ON COLUMN character_selections.character_id IS 'ID del personaje seleccionado (1-6)';
COMMENT ON COLUMN character_selections.character_name IS 'Nombre del personaje';
COMMENT ON COLUMN character_selections.character_class IS 'Clase del personaje';
COMMENT ON COLUMN character_selections.selected_at IS 'Fecha y hora de la selección';

-- Vista para estadísticas de personajes (opcional)
CREATE OR REPLACE VIEW character_stats AS
SELECT 
    character_id,
    character_name,
    character_class,
    COUNT(*) as total_selections,
    COUNT(DISTINCT user_id) as unique_users,
    MAX(selected_at) as last_selected
FROM character_selections
GROUP BY character_id, character_name, character_class
ORDER BY total_selections DESC;

-- Comentario para la vista
COMMENT ON VIEW character_stats IS 'Estadísticas de popularidad de personajes';

-- ============================================
-- Verificación
-- ============================================
-- Ejecuta esta consulta para verificar que todo se creó correctamente:
-- SELECT * FROM character_selections LIMIT 10;
-- SELECT * FROM character_stats;
