/* ======================================================
   films.js — Affichage Netflix, Hero, Catalogue,
   détails + notation, bande-annonce et CRUD Admin Films
   ====================================================== */

const FALLBACK_POSTER = "assets/images/poster-fallback.svg";
let heroIndex = 0;
let heroTimer = null;

// Convertit une URL YouTube classique en URL embed pour iframe
const getYoutubeEmbedUrl = (url = "") => {
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : "";
};

// Crée dynamiquement une carte de film avec createElement() / appendChild()
const createFilmCard = (film) => {
  const cat = getById("categories", film.categoryId);
  const fav = isFilmFavorite(film.id);

  const card = document.createElement("article");
  card.className = "film-card";
  card.dataset.filmId = film.id;

  const posterWrap = document.createElement("div");
  posterWrap.className = "poster-wrap";
  posterWrap.dataset.action = "details";
  posterWrap.dataset.id = film.id;

  const img = document.createElement("img");
  img.src = film.poster || FALLBACK_POSTER;
  img.alt = film.title;
  img.loading = "lazy";
  img.onerror = () => { img.src = FALLBACK_POSTER; };

  const badge = document.createElement("span");
  badge.className = "rating-badge";
  badge.textContent = `★ ${Number(film.rating).toFixed(1)}`;

  const favBtn = document.createElement("button");
  favBtn.type = "button";
  favBtn.className = `fav-icon-btn ${fav ? "is-fav" : ""}`;
  favBtn.dataset.action = "toggle-fav";
  favBtn.dataset.id = film.id;
  favBtn.title = fav ? t("btn_remove_fav") : t("btn_add_fav");
  favBtn.textContent = fav ? "♥" : "♡";

  posterWrap.appendChild(img);
  posterWrap.appendChild(badge);
  posterWrap.appendChild(favBtn);

  const body = document.createElement("div");
  body.className = "film-body";

  const title = document.createElement("h3");
  title.className = "film-title";
  title.title = film.title;
  title.textContent = film.title;

  const meta = document.createElement("div");
  meta.className = "film-meta";
  meta.innerHTML = `<span>${film.year}</span><span>${escapeHTML(getCategoryName(cat))}</span>`;

  const actions = document.createElement("div");
  actions.className = "film-actions";

  const detailsBtn = document.createElement("button");
  detailsBtn.type = "button";
  detailsBtn.className = "btn btn-secondary btn-xs";
  detailsBtn.dataset.action = "details";
  detailsBtn.dataset.id = film.id;
  detailsBtn.textContent = t("btn_details_short");

  const favAction = document.createElement("button");
  favAction.type = "button";
  favAction.className = `btn ${fav ? "btn-danger" : "btn-primary"} btn-xs`;
  favAction.dataset.action = "toggle-fav";
  favAction.dataset.id = film.id;
  favAction.textContent = fav ? t("btn_fav_saved") : t("btn_fav_add");

  actions.appendChild(detailsBtn);
  actions.appendChild(favAction);

  body.appendChild(title);
  body.appendChild(meta);
  body.appendChild(actions);

  card.appendChild(posterWrap);
  card.appendChild(body);
  return card;
};

// Affiche une liste de cartes dans un conteneur
const renderFilmList = (selector, films) => {
  const container = document.querySelector(selector);
  if (!container) return;
  container.innerHTML = "";

  if (!films.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = t("msg_no_films");
    container.appendChild(empty);
    return;
  }
  films.forEach((film) => container.appendChild(createFilmCard(film)));
};

// Bannière Hero rotative sur la page d'accueil
const renderHero = () => {
  const allFilms = getAll("films");
  const featured = allFilms.filter((f) => f.featured);
  const slides = featured.length ? featured : allFilms.slice(0, 4);
  if (!slides.length) return;

  heroIndex = heroIndex % slides.length;
  const film = slides[heroIndex];
  const cat = getById("categories", film.categoryId);
  const director = getById("directors", film.directorId);
  const isFav = isFilmFavorite(film.id);

  const hero = document.querySelector("#hero-banner");
  hero.style.backgroundImage = `url("${film.backdrop || film.poster || FALLBACK_POSTER}")`;

  document.querySelector("#hero-title").textContent = film.title;
  document.querySelector("#hero-desc").textContent = film.description;
  document.querySelector("#hero-meta").innerHTML = `
    <span class="badge badge-red">${escapeHTML(getCategoryName(cat))}</span>
    <span>📅 ${film.year}</span>
    <span>⏱ ${film.duration} min</span>
    <span>★ ${Number(film.rating).toFixed(1)}/10</span>
    <span>🎬 ${escapeHTML(director ? director.name : "—")}</span>
  `;

  const detailsBtn = document.querySelector("#hero-details-btn");
  detailsBtn.onclick = () => openFilmDetailsModal(film.id);

  const favBtn = document.querySelector("#hero-fav-btn");
  favBtn.textContent = isFav ? t("btn_remove_fav") : t("btn_add_fav");
  favBtn.onclick = () => toggleFavoriteFilm(film.id);

  const dotsWrap = document.querySelector("#hero-dots");
  dotsWrap.innerHTML = "";
  slides.forEach((s, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `hero-dot ${i === heroIndex ? "active" : ""}`;
    dot.setAttribute("aria-label", s.title);
    dot.addEventListener("click", () => {
      heroIndex = i;
      renderHero();
      restartHeroTimer();
    });
    dotsWrap.appendChild(dot);
  });
};

const restartHeroTimer = () => {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    heroIndex += 1;
    renderHero();
  }, 6500);
};

// Page d'accueil complète (Hero + 4 sections)
let activeHomeCategory = "all";
const renderHomePage = () => {
  const films = getAll("films");
  renderHero();
  restartHeroTimer();

  const popular = films.filter((f) => f.popular).slice(0, 10);
  const recent = [...films].sort((a, b) => b.year - a.year || b.createdAt.localeCompare(a.createdAt)).slice(0, 10);
  const topRated = [...films].sort((a, b) => b.rating - a.rating).slice(0, 10);

  renderFilmList("#row-popular", popular);
  renderFilmList("#row-recent", recent);
  renderFilmList("#row-top-rated", topRated);

  // Pills de filtre par catégorie sur l'accueil
  const pillsWrap = document.querySelector("#home-cat-pills");
  pillsWrap.innerHTML = "";
  const categories = getAll("categories");
  const allPill = document.createElement("button");
  allPill.type = "button";
  allPill.className = `pill ${activeHomeCategory === "all" ? "active" : ""}`;
  allPill.textContent = t("filter_all");
  allPill.addEventListener("click", () => {
    activeHomeCategory = "all";
    renderHomePage();
  });
  pillsWrap.appendChild(allPill);

  categories.slice(0, 6).forEach((cat) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `pill ${activeHomeCategory === cat.id ? "active" : ""}`;
    pill.textContent = getCategoryName(cat);
    pill.addEventListener("click", () => {
      activeHomeCategory = cat.id;
      renderHomePage();
    });
    pillsWrap.appendChild(pill);
  });

  const filteredByCat = activeHomeCategory === "all"
    ? films.slice(0, 8)
    : films.filter((f) => f.categoryId === activeHomeCategory);
  renderFilmList("#row-by-category", filteredByCat);
};

// Page Catalogue avec recherche instantanée + filtres genre/année + tri
const populateCatalogueFilters = () => {
  const genreSel = document.querySelector("#cat-filter-genre");
  const yearSel = document.querySelector("#cat-filter-year");
  const prevGenre = genreSel.value;
  const prevYear = yearSel.value;

  genreSel.innerHTML = `<option value="">${t("filter_all_genres")}</option>` +
    getAll("categories").map((c) => `<option value="${c.id}">${escapeHTML(getCategoryName(c))}</option>`).join("");

  const years = [...new Set(getAll("films").map((f) => f.year))].sort((a, b) => b - a);
  yearSel.innerHTML = `<option value="">${t("filter_all_years")}</option>` +
    years.map((y) => `<option value="${y}">${y}</option>`).join("");

  genreSel.value = prevGenre;
  yearSel.value = prevYear;
};

const renderCatalogue = () => {
  populateCatalogueFilters();
  const query = document.querySelector("#cat-search").value.trim().toLowerCase();
  const genreId = document.querySelector("#cat-filter-genre").value;
  const year = document.querySelector("#cat-filter-year").value;
  const sortMode = document.querySelector("#cat-sort").value;

  let list = getAll("films").filter((film) => {
    const dir = getById("directors", film.directorId);
    const matchesText = !query ||
      film.title.toLowerCase().includes(query) ||
      (dir && dir.name.toLowerCase().includes(query));
    const matchesGenre = !genreId || film.categoryId === genreId;
    const matchesYear = !year || String(film.year) === year;
    return matchesText && matchesGenre && matchesYear;
  });

  list.sort((a, b) => {
    if (sortMode === "rating-desc") return b.rating - a.rating;
    if (sortMode === "rating-asc") return a.rating - b.rating;
    if (sortMode === "year-desc") return b.year - a.year;
    if (sortMode === "year-asc") return a.year - b.year;
    return a.title.localeCompare(b.title);
  });

  document.querySelector("#catalogue-count").textContent = `${list.length} ${t("label_films_count")}`;
  renderFilmList("#catalogue-grid", list);
};

// Modale Détails d'un film (affiche, description, réalisateur, bande-annonce, notation)
const openFilmDetailsModal = (filmId) => {
  const film = getById("films", filmId);
  if (!film) return;
  const cat = getById("categories", film.categoryId);
  const dir = getById("directors", film.directorId);
  const user = getCurrentUser();
  const currentRating = user ? getUserRating(user.id, film.id) : 0;
  const embedUrl = getYoutubeEmbedUrl(film.trailer);
  const isFav = isFilmFavorite(film.id);

  const body = document.createElement("div");
  body.innerHTML = `
    <div class="detail-grid">
      <img src="${escapeHTML(film.poster || FALLBACK_POSTER)}" alt="${escapeHTML(film.title)}" class="detail-poster" onerror="this.src='${FALLBACK_POSTER}'">
      <div>
        <h3>${escapeHTML(film.title)}</h3>
        <div class="detail-meta">
          <span class="badge badge-red">${escapeHTML(getCategoryName(cat))}</span>
          <span class="badge">📅 ${film.year}</span>
          <span class="badge">⏱ ${film.duration} min</span>
          <span class="badge badge-amber">★ ${Number(film.rating).toFixed(1)}/10</span>
        </div>
        <p>${escapeHTML(film.description)}</p>
        <p class="mt-lg small muted"><strong>${t("label_director")} :</strong> ${escapeHTML(dir ? dir.name : "—")}</p>
        <div class="mt-lg">
          <p class="small"><strong>${t("label_your_rating")} :</strong></p>
          <div class="star-picker" id="rating-picker"></div>
        </div>
      </div>
    </div>
    ${embedUrl
      ? `<iframe class="detail-trailer" src="${embedUrl}" title="Bande-annonce ${escapeHTML(film.title)}" allowfullscreen loading="lazy"></iframe>`
      : `<p class="muted small mt-lg">${t("msg_no_trailer")}</p>`}
  `;

  // Système de notation interactif /10
  const picker = body.querySelector("#rating-picker");
  for (let i = 1; i <= 10; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `star-btn ${i <= currentRating ? "active" : ""}`;
    btn.textContent = i;
    btn.addEventListener("click", () => {
      if (!isLoggedIn()) {
        showToast(t("msg_login_to_rate"), "error");
        return;
      }
      setUserRating(getCurrentUser().id, film.id, i);
      picker.querySelectorAll(".star-btn").forEach((b, idx) => b.classList.toggle("active", idx + 1 <= i));
      showToast(`${t("msg_rating_saved")} ${i}/10`, "success");
    });
    picker.appendChild(btn);
  }

  const favBtn = document.createElement("button");
  favBtn.type = "button";
  favBtn.className = `btn ${isFav ? "btn-danger" : "btn-primary"}`;
  favBtn.textContent = isFav ? t("btn_remove_fav") : t("btn_add_fav");
  favBtn.addEventListener("click", () => {
    toggleFavoriteFilm(film.id);
    const nowFav = isFilmFavorite(film.id);
    favBtn.className = `btn ${nowFav ? "btn-danger" : "btn-primary"}`;
    favBtn.textContent = nowFav ? t("btn_remove_fav") : t("btn_add_fav");
  });

  openModal(film.title, body, [favBtn]);
};

// ---- CRUD Admin : Films ----
const renderAdminFilms = () => {
  const host = document.querySelector("#admin-tab-films");
  const categories = getAll("categories");
  const directors = getAll("directors");

  createCrudTable(host, {
    title: t("tab_films"),
    entity: "films",
    exportName: "cinora-films.csv",
    searchFields: (f) => `${f.title} ${f.description} ${getById("directors", f.directorId)?.name || ""}`,
    filters: [
      {
        label: t("filter_all_genres"),
        options: categories.map((c) => ({ value: c.id, label: getCategoryName(c) })),
        match: (f, val) => f.categoryId === val
      },
      {
        label: t("filter_all_decades"),
        options: [
          { value: "2020", label: "2020+" },
          { value: "2010", label: "2010–2019" },
          { value: "2000", label: "2000–2009" },
          { value: "1990", label: "≤ 1999" }
        ],
        match: (f, val) => {
          if (val === "2020") return f.year >= 2020;
          if (val === "2010") return f.year >= 2010 && f.year <= 2019;
          if (val === "2000") return f.year >= 2000 && f.year <= 2009;
          return f.year <= 1999;
        }
      }
    ],
    columns: [
      { key: "poster", label: t("col_poster"), sortable: false, render: (f) => `<img src="${escapeHTML(f.poster || FALLBACK_POSTER)}" class="table-thumb" alt="${escapeHTML(f.title)}" onerror="this.src='${FALLBACK_POSTER}'">` },
      { key: "title", label: t("col_title"), getValue: (f) => f.title },
      { key: "category", label: t("col_category"), getValue: (f) => getCategoryName(getById("categories", f.categoryId)) },
      { key: "director", label: t("label_director"), getValue: (f) => getById("directors", f.directorId)?.name || "—" },
      { key: "year", label: t("col_year"), getValue: (f) => f.year },
      { key: "duration", label: t("col_duration"), getValue: (f) => f.duration, render: (f) => `${f.duration} min` },
      { key: "rating", label: t("col_rating"), getValue: (f) => f.rating, render: (f) => `<span class="badge badge-amber">★ ${Number(f.rating).toFixed(1)}</span>` }
    ],
    csvHeaders: ["ID", "Titre", "Catégorie", "Réalisateur", "Année", "Durée", "Note"],
    csvRow: (f) => [f.id, f.title, getCategoryName(getById("categories", f.categoryId)), getById("directors", f.directorId)?.name || "", f.year, f.duration, f.rating],
    formFields: () => [
      { name: "title", label: t("col_title"), required: true },
      { name: "year", label: t("col_year"), type: "number", min: 1900, max: 2030, required: true },
      { name: "categoryId", label: t("col_category"), type: "select", required: true, options: getAll("categories").map((c) => ({ value: c.id, label: getCategoryName(c) })) },
      { name: "directorId", label: t("label_director"), type: "select", required: true, options: getAll("directors").map((d) => ({ value: d.id, label: d.name })) },
      { name: "duration", label: t("col_duration") + " (min)", type: "number", min: 1, max: 600, required: true },
      { name: "rating", label: t("col_rating") + " (/10)", type: "number", step: "0.1", min: 0, max: 10, required: true },
      { name: "poster", label: t("label_poster_url"), type: "url", full: true, required: true },
      { name: "trailer", label: t("label_trailer_url"), type: "url", full: true },
      { name: "description", label: t("label_description"), type: "textarea", full: true, required: true }
    ],
    normalizeForm: (values) => ({
      ...values,
      backdrop: values.poster,
      year: Number(values.year),
      duration: Number(values.duration),
      rating: Number(values.rating),
      popular: Number(values.rating) >= 8.3,
      recent: Number(values.year) >= 2018
    }),
    onDetails: (f) => openFilmDetailsModal(f.id),
    onChange: () => { refreshPublicViews(); renderDashboard(); }
  });
};
