/* ======================================================
   categories.js — Vitrine Catégories + CRUD Admin
   ====================================================== */

// Affiche la page Catégories / Genres
const renderCategoriesPage = () => {
  const grid = document.querySelector("#categories-grid");
  const films = getAll("films");
  const categories = getAll("categories");

  grid.innerHTML = "";
  categories.forEach((cat) => {
    const count = films.filter((f) => f.categoryId === cat.id).length;
    const card = document.createElement("div");
    card.className = "category-card";
    card.style.borderInlineStartColor = cat.color || "#E50914";
    card.innerHTML = `
      <h3>${escapeHTML(getCategoryName(cat))}</h3>
      <p class="muted small">${escapeHTML(cat.description || "")}</p>
      <span class="category-count">${count} ${t("label_films_count")} →</span>
    `;
    card.addEventListener("click", () => {
      showSection("catalogue");
      document.querySelector("#cat-filter-genre").value = cat.id;
      renderCatalogue();
    });
    grid.appendChild(card);
  });
};

// CRUD Admin : Catégories
const renderAdminCategories = () => {
  const host = document.querySelector("#admin-tab-categories");

  createCrudTable(host, {
    title: t("tab_categories"),
    entity: "categories",
    exportName: "cinora-categories.csv",
    searchFields: (c) => `${c.name} ${c.nameEn || ""} ${c.nameAr || ""} ${c.description || ""}`,
    filters: [
      {
        label: t("filter_all_status"),
        options: [
          { value: "active", label: t("status_active") },
          { value: "inactive", label: t("status_inactive") }
        ],
        match: (c, val) => c.status === val
      },
      {
        label: t("filter_all_usage"),
        options: [
          { value: "with", label: t("opt_with_films") },
          { value: "empty", label: t("opt_without_films") }
        ],
        match: (c, val) => {
          const count = getAll("films").filter((f) => f.categoryId === c.id).length;
          return val === "with" ? count > 0 : count === 0;
        }
      }
    ],
    columns: [
      { key: "name", label: "FR", getValue: (c) => c.name },
      { key: "nameEn", label: "EN", getValue: (c) => c.nameEn || "—" },
      { key: "nameAr", label: "AR", getValue: (c) => c.nameAr || "—" },
      {
        key: "filmsCount",
        label: t("col_films_count"),
        getValue: (c) => getAll("films").filter((f) => f.categoryId === c.id).length
      },
      {
        key: "status",
        label: t("col_status"),
        getValue: (c) => c.status,
        render: (c) => `<span class="badge ${c.status === "active" ? "badge-green" : "badge-amber"}">${c.status === "active" ? t("status_active") : t("status_inactive")}</span>`
      }
    ],
    csvHeaders: ["ID", "Nom FR", "Nom EN", "Nom AR", "Statut", "Description"],
    csvRow: (c) => [c.id, c.name, c.nameEn || "", c.nameAr || "", c.status, c.description || ""],
    formFields: () => [
      { name: "name", label: "Nom (Français)", required: true },
      { name: "nameEn", label: "Name (English)", required: true },
      { name: "nameAr", label: "الاسم (العربية)", required: true },
      { name: "color", label: t("label_color"), type: "color", value: "#E50914" },
      { name: "status", label: t("col_status"), type: "select", required: true, options: [{ value: "active", label: t("status_active") }, { value: "inactive", label: t("status_inactive") }] },
      { name: "description", label: t("label_description"), type: "textarea", full: true }
    ],
    onDetails: (c) => {
      const count = getAll("films").filter((f) => f.categoryId === c.id).length;
      openDetailsModal(getCategoryName(c), [
        ["FR", c.name],
        ["EN", c.nameEn || "—"],
        ["AR", c.nameAr || "—"],
        [t("col_films_count"), count],
        [t("col_status"), c.status],
        [t("label_description"), c.description || "—"]
      ]);
    },
    onChange: () => { refreshPublicViews(); renderDashboard(); }
  });
};
