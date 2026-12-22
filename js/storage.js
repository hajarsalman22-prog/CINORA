/* ======================================================
   storage.js — Gestion hybride Fetch API + LocalStorage
   Contient aussi les fonctions CRUD et l'export CSV
   ====================================================== */

const STORAGE_KEY = "cinora_data_v1";
const SESSION_KEY = "cinora_session_v1";
const LANG_KEY = "cinora_lang_v1";
const THEME_KEY = "cinora_theme_v1";

// Données minimales de secours si fetch("data/films.json") échoue (ex: ouverture en file://)
const FALLBACK_DATA = {
  categories: [
    { id: "cat-1", name: "Science-Fiction", nameEn: "Sci-Fi", nameAr: "خيال علمي", description: "Voyages spatiaux et mondes futuristes.", color: "#38BDF8", status: "active", createdAt: "2026-01-10" },
    { id: "cat-2", name: "Action", nameEn: "Action", nameAr: "أكشن", description: "Scènes spectaculaires et rythme intense.", color: "#E50914", status: "active", createdAt: "2026-01-10" },
    { id: "cat-3", name: "Drame", nameEn: "Drama", nameAr: "دراما", description: "Récits émouvants et destins humains.", color: "#A855F7", status: "active", createdAt: "2026-01-11" },
    { id: "cat-4", name: "Thriller", nameEn: "Thriller", nameAr: "إثارة وتشويق", description: "Suspense et enquêtes haletantes.", color: "#F59E0B", status: "active", createdAt: "2026-01-12" }
  ],
  directors: [
    { id: "dir-1", name: "Christopher Nolan", nationality: "Britannique", birthYear: 1970, bio: "Réalisateur d'Inception et Interstellar." },
    { id: "dir-2", name: "Denis Villeneuve", nationality: "Canadien", birthYear: 1967, bio: "Réalisateur de Dune et Blade Runner 2049." },
    { id: "dir-3", name: "Bong Joon-ho", nationality: "Sud-Coréen", birthYear: 1969, bio: "Réalisateur oscarisé de Parasite." }
  ],
  films: [
    { id: "mov-1", title: "Dune: Part Two", poster: "https://image.tmdb.org/t/p/w500/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg", trailer: "https://www.youtube.com/watch?v=Way9Dexny3w", description: "Paul Atreides s'unit à Chani et aux Fremen pour mener la révolte.", categoryId: "cat-1", directorId: "dir-2", year: 2024, duration: 166, rating: 8.6, popular: true, recent: true, featured: true, createdAt: "2026-12-20" },
    { id: "mov-2", title: "Inception", poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg", trailer: "https://www.youtube.com/watch?v=YoHD9XEInc0", description: "Dom Cobb infiltre le subconscient pendant le rêve.", categoryId: "cat-1", directorId: "dir-1", year: 2010, duration: 148, rating: 8.8, popular: true, recent: false, featured: true, createdAt: "2026-11-15" },
    { id: "mov-3", title: "Interstellar", poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/pbrkL804c8yAv3zBZR4QPEafpAR.jpg", trailer: "https://www.youtube.com/watch?v=zSWdZVtXT7E", description: "Des explorateurs traversent un trou de ver pour sauver l'humanité.", categoryId: "cat-1", directorId: "dir-1", year: 2014, duration: 169, rating: 8.7, popular: true, recent: false, featured: true, createdAt: "2026-11-10" },
    { id: "mov-4", title: "The Dark Knight", poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg", trailer: "https://www.youtube.com/watch?v=EXeTwQWrcwY", description: "Batman affronte le chaos provoqué par le Joker.", categoryId: "cat-2", directorId: "dir-1", year: 2008, duration: 152, rating: 9.0, popular: true, recent: false, featured: false, createdAt: "2026-11-05" },
    { id: "mov-5", title: "Parasite", poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/vbC0rzdrb7Ohc2TkbEbxtOABECe.jpg", trailer: "https://www.youtube.com/watch?v=5xH0HfJHsaY", description: "La famille Ki-taek s'infiltre dans la maison des riches Park.", categoryId: "cat-4", directorId: "dir-3", year: 2019, duration: 132, rating: 8.5, popular: true, recent: true, featured: false, createdAt: "2026-12-10" }
  ],
  users: [
    { id: "usr-1", name: "Hajar Admin", email: "admin@app.com", password: "admin123", role: "admin", status: "active", createdAt: "2026-01-05" },
    { id: "usr-2", name: "Youssef Benali", email: "user@app.com", password: "user123", role: "user", status: "active", createdAt: "2026-01-12" }
  ],
  favorites: [
    { id: "fav-1", userId: "usr-1", filmId: "mov-1", priority: "high", note: "Incontournable.", createdAt: "2026-12-22" },
    { id: "fav-2", userId: "usr-2", filmId: "mov-4", priority: "high", note: "Chef-d'œuvre.", createdAt: "2026-12-21" }
  ],
  ratings: [],
  stats: [
    { date: "2026-12-22", categoryId: "cat-1", views: 180, favorites: 14, added: 2 },
    { date: "2026-12-15", categoryId: "cat-2", views: 140, favorites: 10, added: 1 },
    { date: "2026-11-20", categoryId: "cat-4", views: 220, favorites: 15, added: 2 }
  ]
};

// Charge les données JSON avec Fetch API et retourne une Promise
async function fetchInitialData(url = "data/films.json") {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Erreur HTTP " + response.status);
    return await response.json();
  } catch (error) {
    console.warn("Utilisation des données locales de secours :", error.message);
    return new Promise((resolve) => resolve(structuredClone(FALLBACK_DATA)));
  }
}

// Initialise LocalStorage si aucune donnée n'existe encore
async function initStorage() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (existing) {
    try {
      return JSON.parse(existing);
    } catch (e) {
      console.warn("Données locales corrompues, rechargement...");
    }
  }
  const freshData = await fetchInitialData();
  saveDB(freshData);
  return freshData;
}

// Lit l'objet complet depuis LocalStorage
const getDB = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(FALLBACK_DATA);
  } catch (e) {
    return structuredClone(FALLBACK_DATA);
  }
};

// Sauvegarde l'objet complet dans LocalStorage
const saveDB = (db) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
};

// Génère un identifiant unique simple (ex: "mov-173487...")
const makeId = (prefix = "item") => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

// ---- Opérations CRUD génériques réutilisables ----
const getAll = (entity) => getDB()[entity] || [];

const getById = (entity, id) => getAll(entity).find((item) => item.id === id) || null;

const addItem = (entity, item) => {
  const db = getDB();
  if (!db[entity]) db[entity] = [];
  const newItem = { ...item, id: item.id || makeId(entity.slice(0, 3)), createdAt: item.createdAt || todayISO() };
  db[entity].push(newItem);
  saveDB(db);
  return newItem;
};

const updateItem = (entity, id, changes) => {
  const db = getDB();
  const list = db[entity] || [];
  db[entity] = list.map((item) => (item.id === id ? { ...item, ...changes, id } : item));
  saveDB(db);
  return db[entity].find((item) => item.id === id) || null;
};

const deleteItem = (entity, id) => {
  const db = getDB();
  db[entity] = (db[entity] || []).filter((item) => item.id !== id);
  // Nettoyage simple des favoris liés à un film ou utilisateur supprimé
  if (entity === "films") {
    db.favorites = (db.favorites || []).filter((fav) => fav.filmId !== id);
  }
  if (entity === "users") {
    db.favorites = (db.favorites || []).filter((fav) => fav.userId !== id);
  }
  saveDB(db);
};

// Réinitialise complètement les données depuis films.json
async function resetAllData() {
  const freshData = await fetchInitialData();
  saveDB(freshData);
  return freshData;
}

// Date du jour au format YYYY-MM-DD
const todayISO = () => new Date().toISOString().slice(0, 10);

// Récupère le nom localisé d'une catégorie (FR / EN / AR)
const getCategoryName = (category, lang = getLang()) => {
  if (!category) return "—";
  if (lang === "en" && category.nameEn) return category.nameEn;
  if (lang === "ar" && category.nameAr) return category.nameAr;
  return category.name;
};

// Enregistre ou met à jour la note utilisateur d'un film (1 à 10)
const setUserRating = (userId, filmId, value) => {
  const db = getDB();
  if (!db.ratings) db.ratings = [];
  const existing = db.ratings.find((r) => r.userId === userId && r.filmId === filmId);
  if (existing) {
    existing.value = value;
  } else {
    db.ratings.push({ userId, filmId, value });
  }
  saveDB(db);
};

const getUserRating = (userId, filmId) => {
  const found = (getDB().ratings || []).find((r) => r.userId === userId && r.filmId === filmId);
  return found ? found.value : 0;
};

// Exportation CSV compatible Excel (UTF-8 avec BOM pour accents et arabe)
const exportToCSV = (filename, headers, rows) => {
  const escapeCell = (val = "") => `"${String(val).replace(/"/g, '""')}"`;
  const csvLines = [
    headers.map(escapeCell).join(";"),
    ...rows.map((row) => row.map(escapeCell).join(";"))
  ];
  const blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
};

// Langue et thème sauvegardés dans LocalStorage
const getLang = () => localStorage.getItem(LANG_KEY) || "fr";
const setLang = (lang) => localStorage.setItem(LANG_KEY, lang);
const getTheme = () => localStorage.getItem(THEME_KEY) || "dark";
const setTheme = (theme) => localStorage.setItem(THEME_KEY, theme);
