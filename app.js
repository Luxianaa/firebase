// 🔥 CONFIGURACIÓN DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyC5HmfqUzCcajYnzOq8bJ_emnoGg6OM0VA",
  authDomain: "galery-app-f37c6.firebaseapp.com",
  databaseURL: "https://galery-app-f37c6-default-rtdb.firebaseio.com",
  projectId: "galery-app-f37c6",
  storageBucket: "galery-app-f37c6.firebasestorage.app",
  messagingSenderId: "119389348761",
  appId: "1:119389348761:web:517f37f84151449b682908",
  measurementId: "G-1LK115P0HZ"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ===== REFERENCIAS AL DOM =====
const movieTitle = document.getElementById('movieTitle');
const movieYear = document.getElementById('movieYear');
const movieGenre = document.getElementById('movieGenre');
const imageUrl = document.getElementById('imageUrl');
const uploadBtn = document.getElementById('uploadBtn');
const cloudStatus = document.getElementById('cloudStatus');
const searchInput = document.getElementById('searchInput');
const galleryGrid = document.getElementById('galleryGrid');
const emptyState = document.getElementById('emptyState');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.querySelector('.modal-close');

// ===== VARIABLES GLOBALES =====
let allPosters = [];

// ===== ESTADO DE CONEXIÓN =====
const connectedRef = db.ref('.info/connected');
connectedRef.on('value', (snap) => {
  if (snap.val() === true) {
    cloudStatus.innerHTML = '<span class="indicator-dot"></span> Connected';
    cloudStatus.classList.remove('disconnected');
  } else {
    cloudStatus.innerHTML = '<span class="indicator-dot"></span> Offline';
    cloudStatus.classList.add('disconnected');
  }
});

// ===== VALIDAR FORMULARIO =====
function checkFormValid() {
  const isValid = movieTitle.value.trim() && 
                  movieYear.value.trim() && 
                  movieGenre.value.trim() && 
                  imageUrl.value.trim();
  uploadBtn.disabled = !isValid;
}

movieTitle.addEventListener('input', checkFormValid);
movieYear.addEventListener('input', checkFormValid);
movieGenre.addEventListener('input', checkFormValid);
imageUrl.addEventListener('input', checkFormValid);

// ===== AGREGAR POSTER =====
uploadBtn.addEventListener('click', async () => {
  if (uploadBtn.disabled) return;

  const title = movieTitle.value.trim();
  const year = parseInt(movieYear.value.trim());
  const genre = movieGenre.value.trim();
  const imgUrl = imageUrl.value.trim();

  uploadBtn.disabled = true;
  uploadBtn.textContent = 'Saving...';

  try {
    // Guardar en Realtime Database
    await db.ref('posters').push({
      title: title,
      year: year,
      genre: genre,
      imageUrl: imgUrl,
      createdAt: firebase.database.ServerValue.TIMESTAMP
    });

    console.log('Poster agregado exitosamente');
    resetUploadForm();

  } catch (error) {
    console.error('Error:', error);
    alert('Error al guardar el poster: ' + error.message);
    uploadBtn.disabled = false;
    uploadBtn.textContent = 'Add to Gallery';
  }
});

// ===== RESETEAR FORMULARIO =====
function resetUploadForm() {
  movieTitle.value = '';
  movieYear.value = '';
  movieGenre.value = '';
  imageUrl.value = '';
  uploadBtn.disabled = true;
  uploadBtn.textContent = 'Add to Gallery';
}

// ===== CARGAR POSTERS EN TIEMPO REAL =====
db.ref('posters').on('value', (snapshot) => {
  allPosters = [];
  galleryGrid.innerHTML = '';

  snapshot.forEach((childSnapshot) => {
    const poster = {
      id: childSnapshot.key,
      ...childSnapshot.val()
    };
    allPosters.push(poster);
  });

  // Ordenar por fecha (más recientes primero)
  allPosters.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  // Renderizar todos los posters
  allPosters.forEach(poster => renderPoster(poster));

  // Mostrar/ocultar estado vacío
  if (allPosters.length === 0) {
    emptyState.style.display = 'block';
    galleryGrid.style.display = 'none';
  } else {
    emptyState.style.display = 'none';
    galleryGrid.style.display = 'grid';
  }
}, (error) => {
  console.error('Error al cargar posters:', error);
  cloudStatus.innerHTML = '<span class="indicator-dot"></span> Connection Error';
  cloudStatus.classList.add('disconnected');
});

// ===== RENDERIZAR POSTER =====
function renderPoster(poster) {
  const card = document.createElement('div');
  card.className = 'poster-card';
  card.dataset.posterId = poster.id;

  const uploadDate = poster.createdAt ? 
    new Date(poster.createdAt).toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    }) : 'Fecha desconocida';

  card.innerHTML = `
    <div class="poster-image-container">
      <img src="${poster.imageUrl}" alt="${poster.title}" class="poster-image" loading="lazy" onerror="this.src='https://via.placeholder.com/300x450/000000/333333?text=No+Image'">
    </div>
    <div class="poster-info">
      <div class="poster-title">${poster.title}</div>
      <div class="poster-meta">
        <span>${poster.year}</span>
        <span>${poster.genre}</span>
      </div>
      <div class="poster-actions">
        <button class="btn-delete" onclick="deletePoster('${poster.id}')">
          Remove
        </button>
      </div>
    </div>
  `;

  // Abrir modal al hacer clic en la imagen
  const imageContainer = card.querySelector('.poster-image-container');
  imageContainer.addEventListener('click', () => {
    modal.style.display = 'block';
    modalImg.src = poster.imageUrl;
    modalCaption.innerHTML = `
      <strong>${poster.title}</strong> (${poster.year})<br>
      ${poster.genre} · Added ${uploadDate}
    `;
  });

  galleryGrid.appendChild(card);
}

// ===== ELIMINAR POSTER =====
async function deletePoster(posterId) {
  if (!confirm('Remove this film from your collection?')) {
    return;
  }

  try {
    // Eliminar de Realtime Database
    await db.ref('posters/' + posterId).remove();
    console.log('Poster eliminado exitosamente');
  } catch (error) {
    console.error('Error al eliminar:', error);
    alert('Error al eliminar el poster: ' + error.message);
  }
}

// ===== BÚSQUEDA =====
searchInput.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase().trim();
  
  const cards = galleryGrid.querySelectorAll('.poster-card');
  cards.forEach(card => {
    const poster = allPosters.find(p => p.id === card.dataset.posterId);
    if (poster) {
      const matchesSearch = 
        poster.title.toLowerCase().includes(searchTerm) ||
        poster.genre.toLowerCase().includes(searchTerm) ||
        poster.year.toString().includes(searchTerm);
      
      card.style.display = matchesSearch ? 'block' : 'none';
    }
  });
});

// ===== CERRAR MODAL =====
modalClose.addEventListener('click', () => {
  modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Cerrar modal con ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.style.display === 'block') {
    modal.style.display = 'none';
  }
});

console.log('🎬 Movie Gallery cargada correctamente');
