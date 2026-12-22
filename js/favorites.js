/* ======================================================
   favorites.js — Favoris liés à chaque utilisateur
   + page Mes Favoris + CRUD Admin Favoris
   ====================================================== */

// Vérifie si un film est dans les favoris de l'utilisateur connecté
const isFilmFavorite = (filmId) => {
  const user = getCurrentUser();
  if (!user) return false;
  return getAll("favorites").some((fav) => fav.userId === user.id && fav.filmId === filmId);
};

// Ajoute ou retire un film des favoris
const toggleFavoriteFilm = (filmId) => {
  const user = getCurrentUser();
  if (!user) {
    showToast(t("fav_login_required"), "error");
    showSection("login");
    return;
  }

  const existing = getAll("favorites").find((f) => f.userId === user.id && f.filmId === filmId);
  if (existing) {
    deleteItem("favorites", existing.id);
    showToast(t("msg_fav_removed"), "success");
  } else {
    addItem("favorites", { userId: user.id, filmId, priority: "medium", note: "" });
    showToast(t("msg_fav_added"), "success");
  }

  refreshPublicViews();
  if (document.querySelector("#section-favorites").classList.contains("active")) renderFavoritesPage();
};

// Page "Mes favoris" (Grille + Tableau CRUD personnel)
const renderFavoritesPage = () => {
  const user = getCurrentUser();
  const notice = document.querySelector("#favorites-guest-notice");
  const content = document.querySelector("#favorites-content");

  if (!user) {
    notice.hidden = false;
    content.hidden = true;
    document.querySelector("#favorites-count").textContent = "";
    return;
  }

  notice.hidden = true;
  content.hidden = false;

  const myFavs = getAll("favorites").filter((fav) => fav.userId === user.id);
  const myFilms = myFavs.map((fav) => getById("films", fav.filmId)).filter(Boolean);

  document.querySelector("#favorites-count").textContent = `${myFilms.length} ${t("label_films_count")}`;
  renderFilmList("#favorites-grid", myFilms);

  const host = document.querySelector("#favorites-crud-host");
  renderFavoritesCrud(host, { scopeUserId: user.id });
};

// CRUD Admin : tous les favoris
const renderAdminFavorites = () => {
  const host = document.querySelector("#admin-tab-favorites");
  renderFavoritesCrud(host, { scopeUserId: null });
};

// Fonction partagée pour le tableau CRUD Favoris (utilisateur ou admin)
const renderFavoritesCrud = (host, { scopeUserId = null } = {}) => {
  const categories = getAll("categories");
  const users = getAll("users");

  const priorityBadge = (p) => {
    if (p === "high") return `<span class="badge badge-red">${t("prio_high")}</span>`;
    if (p === "low") return `<span class="badge badge-green">${t("prio_low")}</span>`;
    return `<span class="badge badge-amber">${t("prio_medium")}</span>`;
  };

  createCrudTable(host, {
    title: scopeUserId ? "" : t("tab_favorites"),
    entity: "favorites",
    baseFilter: scopeUserId ? (fav) => fav.userId === scopeUserId : null,
    exportName: "cinora-favorites.csv",
    searchFields: (fav) => {
      const film = getById("films", fav.filmId);
      const usr = getById("users", fav.userId);
      return `${film?.title || ""} ${usr?.name || ""} ${fav.note || ""}`;
    },
    filters: [
      scopeUserId
        ? {
            label: t("filter_all_genres"),
            options: categories.map((c) => ({ value: c.id, label: getCategoryName(c) })),
            match: (fav, val) => getById("films", fav.filmId)?.categoryId === val
          }
        : {
            label: t("filter_all_users"),
            options: users.map((u) => ({ value: u.id, label: u.name })),
            match: (fav, val) => fav.userId === val
          },
      {
        label: t("filter_all_priorities"),
        options: [
          { value: "high", label: t("prio_high") },
          { value: "medium", label: t("prio_medium") },
          { value: "low", label: t("prio_low") }
        ],
        match: (fav, val) => fav.priority === val
      }
    ],
    columns: [
      { key: "film", label: t("col_title"), getValue: (fav) => getById("films", fav.filmId)?.title || "—" },
      { key: "user", label: t("col_user"), getValue: (fav) => getById("users", fav.userId)?.name || "—" },
      { key: "priority", label: t("col_priority"), getValue: (fav) => fav.priority, render: (fav) => priorityBadge(fav.priority) },
      { key: "note", label: t("col_note"), getValue: (fav) => fav.note || "—" },
      { key: "createdAt", label: t("col_date"), getValue: (fav) => fav.createdAt || "—" }
    ],
    csvHeaders: ["ID", "Film", "Utilisateur", "Priorité", "Note", "Date"],
    csvRow: (fav) => [fav.id, getById("films", fav.filmId)?.title || "", getById("users", fav.userId)?.name || "", fav.priority, fav.note || "", fav.createdAt || ""],
    formFields: () => {
      const fields = [
        { name: "filmId", label: t("col_title"), type: "select", required: true, options: getAll("films").map((f) => ({ value: f.id, label: f.title })) },
        {
          name: "priority",
          label: t("col_priority"),
          type: "select",
          required: true,
          options: [
            { value: "high", label: t("prio_high") },
            { value: "medium", label: t("prio_medium") },
            { value: "low", label: t("prio_low") }
          ]
        },
        { name: "note", label: t("col_note"), type: "textarea", full: true }
      ];
      if (!scopeUserId) {
        fields.unshift({ name: "userId", label: t("col_user"), type: "select", required: true, options: getAll("users").map((u) => ({ value: u.id, label: u.name })) });
      }
      return fields;
    },
    normalizeForm: (values) => ({
      ...values,
      userId: scopeUserId || values.userId
    }),
    onDetails: (fav) => {
      const film = getById("films", fav.filmId);
      const user = getById("users", fav.userId);
      openDetailsModal(t("tab_favorites"), [
        [t("col_title"), film?.title || "—"],
        [t("col_user"), user?.name || "—"],
        [t("col_priority"), fav.priority],
        [t("col_note"), fav.note || "—"],
        [t("col_date"), fav.createdAt || "—"]
      ]);
    },
    onChange: () => {
      refreshPublicViews();
      if (scopeUserId) renderFavoritesPage();
      if (isAdmin()) renderDashboard();
    }
  });
};
