/* ======================================================
   dashboard.js — Dashboard Admin : 6 cartes KPI
   et 5 graphiques Chart.js dynamiques
   ====================================================== */

const chartInstances = {};

// Détruit un graphique existant avant de le redessiner
const mountChart = (canvasId, config) => {
  const canvas = document.querySelector(`#${canvasId}`);
  if (!canvas || typeof Chart === "undefined") return;
  if (chartInstances[canvasId]) chartInstances[canvasId].destroy();
  chartInstances[canvasId] = new Chart(canvas, config);
};

// Filtre les statistiques selon la période choisie (Jour / Semaine / Mois / Année)
const filterStatsByPeriod = (stats, period = "all") => {
  if (period === "all" || period === "year") return stats;
  const reference = new Date("2026-12-22T23:59:59");
  const daysMap = { day: 1, week: 7, month: 30 };
  const maxDays = daysMap[period] || 365;

  return stats.filter((entry) => {
    const diffDays = (reference - new Date(entry.date)) / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= maxDays;
  });
};

// Remplit la liste déroulante de filtre par catégorie
const populateDashboardCategoryFilter = () => {
  const select = document.querySelector("#dash-category");
  if (!select) return;
  const prev = select.value;
  select.innerHTML = `<option value="all">${t("filter_all_genres")}</option>` +
    getAll("categories").map((c) => `<option value="${c.id}">${escapeHTML(getCategoryName(c))}</option>`).join("");
  select.value = prev || "all";
};

// Met à jour les 6 KPI et les 5 graphiques Chart.js
const renderDashboard = () => {
  if (!document.querySelector("#admin-tab-overview")) return;
  populateDashboardCategoryFilter();

  const period = document.querySelector("#dash-period")?.value || "all";
  const categoryId = document.querySelector("#dash-category")?.value || "all";

  const categories = getAll("categories");
  const allFilms = getAll("films");
  const allUsers = getAll("users");
  const allDirectors = getAll("directors");
  const allFavorites = getAll("favorites");

  // Application du filtre catégorie sur les films et favoris
  const films = categoryId === "all" ? allFilms : allFilms.filter((f) => f.categoryId === categoryId);
  const filmIds = new Set(films.map((f) => f.id));
  const favorites = categoryId === "all" ? allFavorites : allFavorites.filter((fav) => filmIds.has(fav.filmId));

  // Calcul de la note moyenne avec reduce()
  const avgRating = films.length
    ? (films.reduce((sum, f) => sum + Number(f.rating), 0) / films.length).toFixed(1)
    : "0.0";

  // 1) 6 Cartes statistiques KPI
  const kpis = [
    { label: t("kpi_films"), value: films.length },
    { label: t("kpi_users"), value: allUsers.length },
    { label: t("kpi_directors"), value: allDirectors.length },
    { label: t("kpi_categories"), value: categories.length },
    { label: t("kpi_favorites"), value: favorites.length },
    { label: t("kpi_avg_rating"), value: `${avgRating} / 10` }
  ];

  const kpiGrid = document.querySelector("#kpi-grid");
  kpiGrid.innerHTML = kpis.map((k) => `
    <div class="kpi-card">
      <div class="kpi-label">${escapeHTML(k.label)}</div>
      <div class="kpi-value">${escapeHTML(String(k.value))}</div>
    </div>
  `).join("");

  // Couleurs et texte selon le thème actif
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const textColor = isLight ? "#141418" : "#FFFFFF";
  const gridColor = isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)";
  const palette = categories.map((c) => c.color || "#E50914");

  const activeCategories = categoryId === "all" ? categories : categories.filter((c) => c.id === categoryId);
  const catLabels = activeCategories.map((c) => getCategoryName(c));
  const filmsByCat = activeCategories.map((c) => allFilms.filter((f) => f.categoryId === c.id).length);
  const favsByCat = activeCategories.map((c) => allFavorites.filter((fav) => getById("films", fav.filmId)?.categoryId === c.id).length);

  // Données filtrées pour Line & Area
  let stats = filterStatsByPeriod(getAll("stats"), period);
  if (categoryId !== "all") stats = stats.filter((s) => s.categoryId === categoryId);
  stats = [...stats].sort((a, b) => a.date.localeCompare(b.date));

  const timeLabels = stats.map((s) => s.date.slice(5));
  const addedSeries = stats.map((s) => s.added);
  const viewsSeries = stats.map((s) => s.views);
  const favSeries = stats.map((s) => s.favorites);

  const baseLegend = { labels: { color: textColor, boxWidth: 12 } };
  const baseScales = {
    x: { ticks: { color: textColor }, grid: { color: gridColor } },
    y: { beginAtZero: true, ticks: { color: textColor }, grid: { color: gridColor } }
  };

  // Graphique 1 : Pie Chart — Répartition des films par genre
  mountChart("chart-pie", {
    type: "pie",
    data: {
      labels: catLabels,
      datasets: [{ data: filmsByCat, backgroundColor: palette, borderColor: "#0B0B0F", borderWidth: 1 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: baseLegend } }
  });

  // Graphique 2 : Donut Chart — Répartition des favoris par catégorie
  mountChart("chart-donut", {
    type: "doughnut",
    data: {
      labels: catLabels,
      datasets: [{ data: favsByCat, backgroundColor: palette, borderColor: "#0B0B0F", borderWidth: 1 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: "58%", plugins: { legend: baseLegend } }
  });

  // Graphique 3 : Bar Chart — Nombre de films par catégorie
  mountChart("chart-bar", {
    type: "bar",
    data: {
      labels: catLabels,
      datasets: [{ label: t("kpi_films"), data: filmsByCat, backgroundColor: "#E50914", borderRadius: 6 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: baseLegend }, scales: baseScales }
  });

  // Graphique 4 : Line Chart — Évolution des films ajoutés
  mountChart("chart-line", {
    type: "line",
    data: {
      labels: timeLabels,
      datasets: [{
        label: t("series_added"),
        data: addedSeries,
        borderColor: "#38BDF8",
        backgroundColor: "#38BDF8",
        tension: 0.35,
        pointRadius: 4
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: baseLegend }, scales: baseScales }
  });

  // Graphique 5 : Area Chart — Évolution des statistiques (vues & favoris)
  mountChart("chart-area", {
    type: "line",
    data: {
      labels: timeLabels,
      datasets: [
        {
          label: t("series_views"),
          data: viewsSeries,
          borderColor: "#E50914",
          backgroundColor: "rgba(229, 9, 20, 0.22)",
          fill: true,
          tension: 0.35
        },
        {
          label: t("series_favorites"),
          data: favSeries,
          borderColor: "#22C55E",
          backgroundColor: "rgba(34, 197, 94, 0.18)",
          fill: true,
          tension: 0.35
        }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: baseLegend }, scales: baseScales }
  });
};

// Branche les filtres dynamiques du dashboard
const initDashboardEvents = () => {
  document.querySelector("#dash-period")?.addEventListener("change", renderDashboard);
  document.querySelector("#dash-category")?.addEventListener("change", renderDashboard);

  document.querySelector("#btn-reset-data")?.addEventListener("click", async () => {
    const confirmed = await confirmAction(t("confirm_reset_data"));
    if (!confirmed) return;
    await resetAllData();
    showToast(t("msg_data_reset"), "success");
    refreshAllAdminTabs();
    refreshPublicViews();
    renderDashboard();
  });
};
