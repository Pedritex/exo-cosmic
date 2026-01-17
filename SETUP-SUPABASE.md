# 🚀 Configuración de Supabase para Exo-Cosmic

## ✅ Credenciales Ya Configuradas

Las credenciales de Supabase ya están configuradas en `config.js`:
- **URL**: `https://bsnckdxabgercyzxeylo.supabase.co`
- **Anon Key**: Configurada ✓

---

## 📋 Pasos para Completar la Configuración

### Paso 1: Crear la Tabla en Supabase

1. Ve a tu proyecto de Supabase: https://supabase.com/dashboard/project/bsnckdxabgercyzxeylo

2. En el menú lateral, haz clic en **SQL Editor**

3. Haz clic en **New Query**

4. Copia y pega el contenido completo del archivo `database-setup.sql` (está en este mismo directorio)

5. Haz clic en **Run** para ejecutar el script

6. Deberías ver un mensaje de éxito: "Success. No rows returned"

7. Verifica que la tabla se creó:
   - Ve a **Table Editor** en el menú lateral
   - Deberías ver la tabla `character_selections`

---

### Paso 2: Configurar Autenticación con Google

1. En tu proyecto de Supabase, ve a **Authentication > Providers**

2. Busca **Google** en la lista de proveedores

3. Habilita el toggle de Google

4. Necesitarás configurar OAuth en Google Cloud Console:

#### 4.1 Crear Credenciales en Google Cloud Console

1. Ve a https://console.cloud.google.com
2. Crea un nuevo proyecto o selecciona uno existente
3. Ve a **APIs & Services > Credentials**
4. Haz clic en **Create Credentials > OAuth 2.0 Client ID**
5. Si es la primera vez, configura la pantalla de consentimiento:
   - Tipo: Externo
   - Nombre de la aplicación: "Exo-Cosmic"
   - Email de soporte: tu email
   - Guarda y continúa

#### 4.2 Configurar OAuth Client ID

1. Tipo de aplicación: **Web application**
2. Nombre: "Exo-Cosmic Web"
3. **Authorized JavaScript origins**:
   ```
   http://localhost:8080
   https://bsnckdxabgercyzxeylo.supabase.co
   ```
4. **Authorized redirect URIs**:
   ```
   https://bsnckdxabgercyzxeylo.supabase.co/auth/v1/callback
   ```
5. Haz clic en **Create**
6. Copia el **Client ID** y **Client Secret**

#### 4.3 Configurar en Supabase

1. Vuelve a Supabase > **Authentication > Providers > Google**
2. Pega el **Client ID** de Google
3. Pega el **Client Secret** de Google
4. En **Authorized Client IDs**, agrega el Client ID
5. Haz clic en **Save**

---

### Paso 3: Configurar URLs Permitidas

1. En Supabase, ve a **Authentication > URL Configuration**

2. En **Redirect URLs**, agrega:
   ```
   http://localhost:8080
   http://localhost:8080/
   ```

3. En **Site URL**, configura:
   ```
   http://localhost:8080
   ```

4. Haz clic en **Save**

---

### Paso 4: Probar la Aplicación

1. Asegúrate de que el servidor local esté corriendo:
   ```bash
   python3 -m http.server 8080
   ```

2. Abre tu navegador en: http://localhost:8080

3. Haz clic en **Iniciar Sesión**

4. Deberías ver la pantalla de login de Google

5. Inicia sesión con tu cuenta de Google

6. Serás redirigido de vuelta a la aplicación

7. Haz clic en cualquier personaje para ver sus detalles

8. Haz clic en **Seleccionar Héroe**

9. Deberías ver una notificación de éxito

---

### Paso 5: Verificar que los Datos se Guardaron

1. Ve a Supabase > **Table Editor**

2. Selecciona la tabla `character_selections`

3. Deberías ver tu selección registrada con:
   - Tu user_id
   - Tu email
   - El personaje que seleccionaste
   - La fecha y hora de selección

---

## 🎮 Funcionalidades del Juego

### Personajes Disponibles:

1. **Nova Striker** - Guerrero Cósmico
   - Fuerza: 95 | Velocidad: 75 | Defensa: 80 | Energía: 70

2. **Quantum Sage** - Hechicero Dimensional
   - Fuerza: 50 | Velocidad: 85 | Defensa: 60 | Energía: 100

3. **Void Assassin** - Cazador de las Sombras
   - Fuerza: 70 | Velocidad: 100 | Defensa: 55 | Energía: 75

4. **Titan Defender** - Guardián Galáctico
   - Fuerza: 85 | Velocidad: 50 | Defensa: 100 | Energía: 65

5. **Celestial Healer** - Sanadora Divina
   - Fuerza: 45 | Velocidad: 70 | Defensa: 65 | Energía: 95

6. **Cyber Gunner** - Francotirador Tecnológico
   - Fuerza: 65 | Velocidad: 80 | Defensa: 60 | Energía: 80

---

## 📊 Ver Estadísticas

Para ver qué personajes son más populares, ejecuta este SQL en Supabase:

```sql
SELECT * FROM character_stats;
```

Esto te mostrará:
- Total de selecciones por personaje
- Número de usuarios únicos que lo seleccionaron
- Última vez que fue seleccionado

---

## 🐛 Solución de Problemas

### Error: "Invalid login credentials"
- Verifica que configuraste correctamente las credenciales de Google OAuth
- Asegúrate de que las URLs de redirección coincidan exactamente

### Error: "Failed to insert"
- Verifica que ejecutaste el script SQL completo
- Verifica que las políticas RLS estén habilitadas

### No aparece el botón de Google
- Verifica que habilitaste Google en Authentication > Providers
- Limpia la caché del navegador y recarga la página

### Las selecciones no se guardan
- Abre la consola del navegador (F12) para ver errores
- Verifica que estés autenticado (tu nombre debería aparecer arriba a la derecha)

---

## 🎯 Próximos Pasos (Opcional)

1. **Generar imágenes reales** para los personajes con IA
2. **Crear un dashboard** para ver estadísticas en tiempo real
3. **Agregar más personajes** al juego
4. **Implementar un sistema de equipos** (usuarios pueden formar equipos)
5. **Agregar logros** (seleccionar todos los personajes, etc.)
6. **Desplegar en producción** (Vercel, Netlify, etc.)

---

## 📞 Soporte

Si tienes problemas, revisa:
1. La consola del navegador (F12 > Console)
2. Los logs de Supabase (Logs > Auth)
3. El archivo README.md para más información

---

¡Disfruta jugando Exo-Cosmic! 🚀✨
