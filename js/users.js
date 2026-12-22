/* ======================================================
   users.js — CRUD Admin Utilisateurs & rôles
   ====================================================== */

const renderAdminUsers = () => {
  const host = document.querySelector("#admin-tab-users");

  createCrudTable(host, {
    title: t("tab_users"),
    entity: "users",
    exportName: "cinora-users.csv",
    searchFields: (u) => `${u.name} ${u.email} ${u.role}`,
    filters: [
      {
        label: t("filter_all_roles"),
        options: [
          { value: "admin", label: "Admin" },
          { value: "user", label: "User" }
        ],
        match: (u, val) => u.role === val
      },
      {
        label: t("filter_all_status"),
        options: [
          { value: "active", label: t("status_active") },
          { value: "inactive", label: t("status_inactive") }
        ],
        match: (u, val) => u.status === val
      }
    ],
    columns: [
      { key: "name", label: t("col_name"), getValue: (u) => u.name },
      { key: "email", label: t("label_email"), getValue: (u) => u.email },
      {
        key: "role",
        label: t("col_role"),
        getValue: (u) => u.role,
        render: (u) => `<span class="badge ${u.role === "admin" ? "badge-red" : ""}">${escapeHTML(u.role)}</span>`
      },
      {
        key: "status",
        label: t("col_status"),
        getValue: (u) => u.status,
        render: (u) => `<span class="badge ${u.status === "active" ? "badge-green" : "badge-amber"}">${u.status === "active" ? t("status_active") : t("status_inactive")}</span>`
      },
      {
        key: "favCount",
        label: t("tab_favorites"),
        getValue: (u) => getAll("favorites").filter((f) => f.userId === u.id).length
      }
    ],
    csvHeaders: ["ID", "Nom", "Email", "Rôle", "Statut", "Date"],
    csvRow: (u) => [u.id, u.name, u.email, u.role, u.status, u.createdAt || ""],
    formFields: () => [
      { name: "name", label: t("col_name"), required: true },
      { name: "email", label: t("label_email"), type: "email", required: true },
      { name: "password", label: t("label_password"), type: "text", required: true },
      { name: "role", label: t("col_role"), type: "select", required: true, options: [{ value: "user", label: "User" }, { value: "admin", label: "Admin" }] },
      { name: "status", label: t("col_status"), type: "select", required: true, options: [{ value: "active", label: t("status_active") }, { value: "inactive", label: t("status_inactive") }] }
    ],
    onDetails: (u) => {
      const favCount = getAll("favorites").filter((f) => f.userId === u.id).length;
      openDetailsModal(u.name, [
        [t("label_email"), u.email],
        [t("col_role"), u.role],
        [t("col_status"), u.status],
        [t("tab_favorites"), favCount],
        [t("col_date"), u.createdAt || "—"]
      ]);
    },
    onChange: () => { renderDashboard(); }
  });
};
