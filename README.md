# 🎬 Cinema Gallery - Galería de Posters de Películas

**Proyecto de Cloud Computing - Firebase**

Una aplicación web minimalista para crear y gestionar tu colección personal de posters de películas, inspirada en el diseño de Mubi y Letterboxd.

---

## 📌 ¿Qué hace esta aplicación?

Esta app te permite:
- ✅ **Agregar películas** con título, año, género y poster
- ✅ **Ver tu colección** en una galería elegante
- ✅ **Buscar películas** por título, año o género
- ✅ **Eliminar películas** de tu colección
- ✅ **Todo se guarda en la nube** (Firebase)
- ✅ **Acceso desde cualquier lugar** con internet

---

## � Acceso a la App

**URL:** https://galery-app-f37c6.web.app

---

## 🔧 Tecnologías Utilizadas

### **Frontend (Interfaz):**
- HTML5
- CSS3 (diseño minimalista estilo Mubi)
- JavaScript (Vanilla JS)

### **Backend (Servicios en la Nube):**
- **Firebase Realtime Database** - Base de datos en tiempo real
- **Firebase Hosting** - Alojamiento web
- **Firebase Authentication** (opcional para futuro)

---

## ⚙️ Servicios de Google Cloud Firebase

### 1. **Realtime Database**
- **¿Qué hace?** Guarda los datos de tus películas (título, año, género, URL del poster)
- **¿Por qué?** Sincronización en tiempo real - si agregas una película, aparece inmediatamente
- **Estructura de datos:**
  ```
  posters/
    └── {id-aleatorio}/
        ├── title: "Inception"
        ├── year: 2010
        ├── genre: "Sci-Fi"
        ├── imageUrl: "https://..."
        └── createdAt: 1699123456789
  ```

### 2. **Firebase Hosting**
- **¿Qué hace?** Aloja tu aplicación web en internet
- **¿Por qué?** Tu app está disponible 24/7 desde cualquier navegador
- **URL:** `https://galery-app-f37c6.web.app`

---

## 🎯 Cómo Funciona

### **Flujo de Datos:**

```
Usuario ingresa datos → JavaScript valida → 
Firebase guarda en la nube → Base de datos actualiza → 
App muestra la película en tiempo real
```

### **Paso a Paso:**

1. **Usuario escribe** título, año, género y URL del poster
2. **JavaScript valida** que todos los campos estén llenos
3. **Firebase Database** guarda los datos en la nube
4. **Listener en tiempo real** detecta cambios
5. **App renderiza** automáticamente la nueva película
6. **Todo sincronizado** - si abres en otro dispositivo, ves lo mismo

---

## 💡 Características Técnicas

### **Sincronización en Tiempo Real**
- No necesitas recargar la página
- Los cambios se reflejan instantáneamente
- Usa WebSockets de Firebase

### **Diseño Responsive**
- Funciona en móvil, tablet y desktop
- Grid adaptable según el tamaño de pantalla

### **Sin Base de Datos Local**
- Todo está en la nube
- No ocupa espacio en tu dispositivo
- Accesible desde cualquier lugar

---

## 📖 Cómo Usar

### **Agregar una Película:**

1. Ve a [Letterboxd.com](https://letterboxd.com/)
2. Busca una película
3. Haz **clic derecho** en el poster → **"Copiar dirección de imagen"**
4. En la app, llena:
   - Film Title: `Inception`
   - Year: `2010`
   - Genre: `Sci-Fi`
   - Image URL: *pega la URL copiada*
5. Haz clic en **"ADD TO GALLERY"**
6. ¡Listo! Tu película aparece instantáneamente

### **Buscar:**
- Escribe en el buscador (busca por título, año o género)

### **Ver Poster Completo:**
- Haz clic en cualquier poster para verlo grande

### **Eliminar:**
- Pasa el mouse sobre una película
- Haz clic en **"REMOVE"**

---

## 🏗️ Arquitectura del Proyecto

```
firebase-movie-gallery/
├── index.html          # Estructura HTML
├── style.css           # Diseño minimalista Mubi-style
├── app.js              # Lógica + integración Firebase
├── firebase.json       # Configuración de Hosting
└── .firebaserc         # Proyecto de Firebase
```

---

## 🔐 Configuración de Firebase

### **Realtime Database - Reglas:**
```json
{
  "rules": {
    "posters": {
      ".read": true,
      ".write": true
    }
  }
}
```

⚠️ **Nota:** Estas reglas son para desarrollo. Para producción, implementa autenticación.

---

## 🚀 Despliegue

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Desplegar
firebase deploy --only hosting
```

---

## 📊 Ventajas de Usar Firebase

| Característica | Beneficio |
|---------------|-----------|
| **Gratis** | Plan Spark sin costo |
| **Escalable** | Crece con tu proyecto |
| **Rápido** | Sincronización en milisegundos |
| **Seguro** | Reglas de seguridad configurables |
| **Global** | CDN de Google |
| **Sin Servidor** | No necesitas backend propio |

---

## 🎨 Diseño

Inspirado en **Mubi** y **Letterboxd**:
- Fondo negro puro (#000000)
- Tipografía: Helvetica Neue
- Minimalismo y espacios generosos
- Enfoque en las imágenes

---

## 📈 Mejoras Futuras

- [ ] Autenticación con Google
- [ ] Colecciones privadas por usuario
- [ ] Ratings y reseñas
- [ ] Compartir colecciones públicas
- [ ] Modo lista vs. grid
- [ ] Filtros por género/año
- [ ] Exportar a PDF

---

## 🎓 Conceptos de Cloud que Aprendes

✅ **Base de datos NoSQL** (Realtime Database)  
✅ **Hosting en la nube** (Firebase Hosting)  
✅ **APIs REST** (Firebase SDK)  
✅ **Sincronización en tiempo real** (WebSockets)  
✅ **Despliegue continuo** (Firebase CLI)  
✅ **Configuración de reglas de seguridad**  
✅ **Gestión de proyectos en Google Cloud**

---

## 👤 Autor

**Proyecto académico - Cloud Computing**  
Universidad: [Tu Universidad]  
Fecha: Noviembre 2025

---

## 📝 Licencia

Este proyecto es educativo y de código abierto.

---

## 🔗 Enlaces Útiles

- [Firebase Console](https://console.firebase.google.com/project/galery-app-f37c6)
- [App en Vivo](https://galery-app-f37c6.web.app)
- [Letterboxd](https://letterboxd.com/)
- [Documentación Firebase](https://firebase.google.com/docs)

---

**¡Disfruta tu galería de cine! 🎬✨**

## 📋 Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Cuenta de Google / Firebase
- Conexión a Internet

## 🚀 Pasos para Configurar

### 1️⃣ Habilitar Realtime Database

1. Ve a https://console.firebase.google.com
2. Selecciona tu proyecto: `notas-app-5d8ff` (o tu proyecto)
3. En el menú lateral, ve a **Compilación** → **Realtime Database**
4. Haz clic en "Crear base de datos"
5. Selecciona tu región (preferiblemente la más cercana)
6. Selecciona "Comenzar en **modo bloqueado**"
7. Haz clic en "Habilitar"

### 2️⃣ Configurar Reglas de Seguridad

En **Realtime Database** → **Reglas**, reemplaza todo con:

```json
{
  "rules": {
    "posters": {
      ".read": true,
      ".write": true
    }
  }
}
```

Haz clic en **"Publicar"**.

⚠️ **IMPORTANTE**: Estas reglas son para desarrollo/pruebas. Permiten que cualquiera lea y escriba. Para producción, implementa autenticación y reglas más restrictivas.

### 3️⃣ Verificar Configuración

La configuración de Firebase ya está en `app.js`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyCsuk0Oc92i2ehBLxbPh7QM4Vz-oWIVpbo",
  authDomain: "notas-app-5d8ff.firebaseapp.com",
  projectId: "notas-app-5d8ff",
  storageBucket: "notas-app-5d8ff.appspot.com",
  messagingSenderId: "957622010681",
  appId: "1:957622010681:web:f5cfe3995319d298e89ee8",
  databaseURL: "https://notas-app-5d8ff-default-rtdb.firebaseio.com/"
};
```

### 4️⃣ Abrir la App

1. Abre el archivo `index.html` en tu navegador
2. ¡Listo! Ya puedes empezar a agregar posters

## 💡 Cómo Usar

### Agregar un Poster:
1. Escribe el **título de la película**
2. Ingresa el **año** (ej: 2024)
3. Escribe el **género** (ej: Acción, Drama, Comedia)
4. **Pega la URL de la imagen** del poster
   - Puedes buscar posters en:
     - [The Movie Database (TMDb)](https://www.themoviedb.org/)
     - [IMDb](https://www.imdb.com/)
     - O cualquier URL pública de imagen
5. Haz clic en "➕ Agregar Poster"
6. El poster aparecerá en la galería instantáneamente

### 🎯 Cómo Obtener URLs de Posters:

**Opción 1: Letterboxd (Recomendado)** ⭐
1. Busca tu película en https://letterboxd.com/
2. Abre la página de la película
3. Haz clic derecho en el poster
4. Selecciona "Copiar dirección de imagen"
5. Pega la URL en la app
   - Las URLs de Letterboxd se ven así: `https://a.ltrbxd.com/resized/film-poster/...`

**Opción 2: The Movie Database (TMDb)**
1. Busca tu película en https://www.themoviedb.org/
2. Haz clic derecho en el poster
3. Selecciona "Copiar dirección de imagen"
4. Pega la URL en la app

**Opción 3: IMDb**
1. Busca tu película en https://www.imdb.com/
2. Haz clic en el poster para ampliarlo
3. Clic derecho → "Copiar dirección de imagen"
4. Pega la URL

**Opción 4: URLs directas**
- Cualquier URL que termine en `.jpg`, `.png`, `.webp`
- Ejemplo: `https://ejemplo.com/poster.jpg`

### Ver un Poster:
- Haz clic en cualquier imagen para verla en tamaño completo
- Cierra el modal haciendo clic en la X o presionando ESC

### Buscar:
- Usa el buscador para filtrar por título, año o género

### Eliminar:
- Haz clic en "🗑️ Eliminar" en cualquier poster
- Confirma la eliminación

## 📁 Estructura del Proyecto

```
firebase-movie-gallery/
├── index.html       ← Estructura HTML
├── style.css        ← Estilos y diseño
├── app.js           ← Lógica JS + Firebase
└── README.md        ← Este archivo
```

## 🔧 Servicios Firebase Utilizados

- **Realtime Database**: Almacenamiento de datos de películas (título, año, género, URL)
- **Firebase Hosting**: (Opcional) Para desplegar la app

**✅ Plan Spark (Gratis)**: Todo funciona sin necesidad de tarjeta de crédito

## 📊 Estructura de Datos en Realtime Database

Ruta: `/posters/{pushId}`

```json
{
  "title": "Inception",
  "year": 2010,
  "genre": "Ciencia Ficción",
  "imageUrl": "https://image.tmdb.org/t/p/w500/abc123.jpg",
  "createdAt": 1699123456789
}
```

## 🎨 Características Técnicas

- **Grid responsive**: Se adapta a diferentes tamaños de pantalla
- **Lazy loading**: Las imágenes se cargan solo cuando son visibles
- **Validación de formulario**: No se puede subir sin completar todos los campos
- **Progreso en tiempo real**: Barra que muestra el % de subida
- **Manejo de errores**: Alerts y logs en consola
- **Sincronización en tiempo real**: Los cambios se reflejan automáticamente

## 🚀 Desplegar en Firebase Hosting (Opcional)

Si quieres que tu galería esté en Internet:

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Iniciar sesión
firebase login

# Desde la carpeta firebase-movie-gallery
firebase init hosting

# Desplegar
firebase deploy --only hosting
```

## 🐛 Solución de Problemas

### "Conectando a Firebase..." no cambia
- Verifica la configuración en `app.js`
- Asegúrate de que Realtime Database está habilitado
- Revisa la consola del navegador (F12)

### Error al agregar posters
- Verifica las reglas de Realtime Database (deben permitir escritura)
- Asegúrate de que la URL de la imagen es válida
- Revisa que el databaseURL en la config es correcto

### Las imágenes no se muestran
- Verifica que la URL de la imagen es accesible
- Algunas URLs requieren estar logueado en el sitio original
- Usa URLs públicas (TMDb, Imgur, etc.)
- Si aparece "Sin Imagen", la URL no es válida

### Error de permisos
- Asegúrate de tener las reglas configuradas correctamente
- Verifica que publicaste las reglas después de editarlas

## 📚 Recursos Útiles

- [Firebase Realtime Database Docs](https://firebase.google.com/docs/database)
- [The Movie Database (TMDb)](https://www.themoviedb.org/) - Para obtener posters
- [IMDb](https://www.imdb.com/) - Otra fuente de posters
- [Firebase Console](https://console.firebase.google.com)

## 🎓 Conceptos que Aprendes

✅ Bases de datos en tiempo real (Firebase Realtime Database)  
✅ Sincronización en tiempo real entre usuarios  
✅ Manejo de URLs y recursos externos  
✅ Validación de formularios  
✅ Responsive design  
✅ Modales y UX  
✅ **Uso del plan gratuito de Firebase**

## 🔐 Mejoras para Producción

- [ ] Implementar autenticación de usuarios (Firebase Auth)
- [ ] Reglas de seguridad más restrictivas (solo usuarios autenticados)
- [ ] Validación de URLs en el cliente y servidor
- [ ] Rate limiting para prevenir spam
- [ ] Paginación para muchas imágenes
- [ ] Categorías y tags avanzados
- [ ] Ratings y comentarios de usuarios
- [ ] Cache de imágenes para mejor rendimiento

## 💰 Ventajas de Esta Implementación

✅ **100% Gratis**: No requiere plan de pago  
✅ **Sin límites de imágenes**: Solo guardas URLs, no archivos  
✅ **Rápido**: No hay subida de archivos  
✅ **Fácil de mantener**: Menor complejidad que Storage  
✅ **Perfecto para aprender**: Ideal para proyectos escolares  

¡Disfruta creando tu galería de posters de películas! 🎬✨
