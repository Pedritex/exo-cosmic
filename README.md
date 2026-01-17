# Instrucciones de Configuración - Exo-Cosmic

## 🎮 Proyecto: Videojuego de Selección de Personajes con Supabase

### 📁 Archivos Creados:
- `index.html` - Estructura HTML del juego
- `styles.css` - Estilos modernos con animaciones
- `app.js` - Lógica de la aplicación
- `config.js` - Configuración de Supabase y datos de personajes

---

## 🚀 Pasos para Configurar el Proyecto:

### 1️⃣ Configurar Supabase

#### A) Crear cuenta y proyecto:
1. Ve a https://supabase.com
2. Crea una cuenta gratuita
3. Crea un nuevo proyecto (elige una región cercana)
4. Espera a que el proyecto se inicialice (~2 minutos)

#### B) Crear la tabla de base de datos:
1. En tu proyecto de Supabase, ve a **SQL Editor**
2. Crea un nuevo query
3. Copia y pega este código SQL:

```sql
-- Crear tabla para almacenar las selecciones de personajes
CREATE TABLE character_selections (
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

-- Habilitar Row Level Security
ALTER TABLE character_selections ENABLE ROW LEVEL SECURITY;

-- Política para permitir que los usuarios vean todas las selecciones
CREATE POLICY "Permitir lectura pública" ON character_selections
    FOR SELECT USING (true);

-- Política para permitir que los usuarios autenticados inserten
CREATE POLICY "Permitir inserción autenticada" ON character_selections
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Índices para mejorar el rendimiento
CREATE INDEX idx_character_selections_user_id ON character_selections(user_id);
CREATE INDEX idx_character_selections_created_at ON character_selections(created_at DESC);
```

4. Haz clic en **Run** para ejecutar el SQL

#### C) Configurar autenticación con Google:
1. Ve a **Authentication > Providers** en Supabase
2. Encuentra **Google** en la lista
3. Habilita el proveedor de Google
4. Sigue las instrucciones para crear credenciales OAuth en Google Cloud Console:
   - Ve a https://console.cloud.google.com
   - Crea un nuevo proyecto o selecciona uno existente
   - Habilita la API de Google+ 
   - Crea credenciales OAuth 2.0
   - Agrega las URLs de redirección que Supabase te proporciona
5. Copia el Client ID y Client Secret en Supabase

#### D) Obtener tus credenciales de Supabase:
1. Ve a **Settings > API** en tu proyecto de Supabase
2. Copia estos dos valores:
   - **Project URL** (ejemplo: https://xxxxx.supabase.co)
   - **anon public** key (una cadena larga de caracteres)

---

### 2️⃣ Actualizar config.js

1. Abre el archivo `config.js`
2. Reemplaza las líneas 3-4 con tus credenciales reales:

```javascript
const SUPABASE_URL = 'https://tu-proyecto.supabase.co'; // Tu URL real
const SUPABASE_ANON_KEY = 'tu-clave-anon-real'; // Tu clave anon real
```

---

### 3️⃣ Ejecutar el Proyecto

#### Opción A: Servidor local simple
```bash
# En la terminal, navega al directorio del proyecto
cd /Users/perichorico/.gemini/antigravity/playground/exo-cosmic

# Inicia un servidor HTTP simple
python3 -m http.server 8000
```

Luego abre tu navegador en: http://localhost:8000

#### Opción B: Live Server (si usas VS Code)
1. Instala la extensión "Live Server" en VS Code
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

---

### 4️⃣ Probar la Aplicación

1. Abre la aplicación en tu navegador
2. Haz clic en "Iniciar Sesión"
3. Inicia sesión con tu cuenta de Google
4. Haz clic en cualquier personaje para ver sus detalles
5. Haz clic en "Seleccionar Héroe"
6. ¡La selección se guardará en Supabase!

---

### 5️⃣ Verificar que Funciona

Para verificar que las selecciones se están guardando:

1. Ve a Supabase > **Table Editor**
2. Selecciona la tabla `character_selections`
3. Deberías ver los registros de las selecciones de personajes

---

## 🎨 Características del Juego:

✅ **6 Personajes únicos** con diferentes clases y habilidades
✅ **Diseño moderno** con animaciones de estrellas y efectos glassmorphism
✅ **Autenticación con Google** vía Supabase
✅ **Base de datos en tiempo real** que registra cada selección
✅ **Modal interactivo** con estadísticas detalladas
✅ **Responsive design** que funciona en móviles y desktop
✅ **Notificaciones elegantes** para feedback al usuario

---

## 📊 Datos que se Guardan en Supabase:

Cada vez que un usuario selecciona un personaje, se guarda:
- ID del usuario
- Email del usuario
- Nombre del usuario
- ID del personaje seleccionado
- Nombre del personaje
- Clase del personaje
- Fecha y hora de la selección

---

## 🐛 Solución de Problemas:

**Error: "Invalid API key"**
- Verifica que copiaste correctamente la URL y la clave anon de Supabase

**Error: "Failed to insert"**
- Verifica que creaste la tabla correctamente con el SQL proporcionado
- Verifica que las políticas RLS estén configuradas

**No aparece el botón de Google**
- Verifica que configuraste el proveedor de Google en Supabase
- Verifica que agregaste las URLs de redirección correctas

**Las imágenes no se ven**
- Es normal, estamos usando placeholders SVG de colores
- Opcionalmente puedes generar imágenes reales con IA

---

## 🎯 Próximos Pasos (Opcional):

1. Generar imágenes reales para los personajes con IA
2. Agregar un dashboard para ver estadísticas de selecciones
3. Implementar un sistema de ranking de personajes más populares
4. Agregar más personajes al juego
5. Implementar un sistema de logros

---

¿Necesitas ayuda con algún paso específico?
