/* ======================================================
   directors.js — CRUD Admin Réalisateurs
   ====================================================== */

const renderAdminDirectors = () => {
  const host = document.querySelector("#admin-tab-directors");
  const nationalities = [...new Set(getAll("directors").map((d) => d.nationality))].sort();

  createCrudTable(host, {
    title: t("tab_directors"),
    entity: "directors",
    exportName: "cinora-directors.csv",
    searchFields: (d) => `${d.name} ${d.nationality} ${d.bio || ""}`,
    filters: [
      {
        label: t("filter_all_nationalities"),
        options: nationalities.map((n) => ({ value: n, label: n })),
        match: (d, val) => d.nationality === val
      },
      {
        label: t("filter_all_generations"),
        options: [
          { value: "before1960", label: "< 1960" },
          { value: "1960-1975", label: "1960–1975" },
          { value: "after1975", label: "> 1975" }
        ],
        match: (d, val) => {
          if (val === "before1960") return d.birthYear < 1960;
          if (val === "1960-1975") return d.birthYear >= 1960 && d.birthYear <= 1975;
          return d.birthYear > 1975;
        }
      }
    ],
    columns: [
      { key: "name", label: t("col_name"), getValue: (d) => d.name },
      { key: "nationality", label: t("col_nationality"), getValue: (d) => d.nationality },
      { key: "birthYear", label: t("col_birth_year"), getValue: (d) => d.birthYear },
      {
        key: "filmsCount",
        label: t("col_films_count"),
        getValue: (d) => getAll("films").filter((f) => f.directorId === d.id).length
      }
    ],
    csvHeaders: ["ID", "Nom", "Nationalité", "Année de naissance", "Nb. Films", "Biographie"],
    csvRow: (d) => [d.id, d.name, d.nationality, d.birthYear, getAll("films").filter((f) => f.directorId === d.id).length, d.bio || ""],
    formFields: () => [
      { name: "name", label: t("col_name"), required: true },
      { name: "nationality", label: t("col_nationality"), required: true },
      { name: "birthYear", label: t("col_birth_year"), type: "number", min: 1880, max: 2010, required: true },
      { name: "bio", label: t("label_bio"), type: "textarea", full: true, required: true }
    ],
    normalizeForm: (values) => ({ ...values, birthYear: Number(values.birthYear) }),
    onDetails: (d) => {
      const filmTitles = getAll("films").filter((f) => f.directorId === d.id).map((f) => f.title).join(", ") || "—";
      openDetailsModal(d.name, [
        [t("col_nationality"), d.nationality],
        [t("col_birth_year"), d.birthYear],
        [t("label_bio"), d.bio || "—"],
        [t("tab_films"), filmTitles]
      ]);
    },
    onChange: () => { renderDashboard(); }
  });
};
