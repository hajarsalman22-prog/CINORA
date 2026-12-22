/* ======================================================
   main.js — Point d'entrée principal de CINORA
   Contient : i18n (FR / EN / AR + RTL), navigation,
   Event Delegation, modales, toasts et moteur CRUD
   ====================================================== */

// Dictionnaire de traductions (Français, Anglais, Arabe)
const I18N = {
  fr: {
    nav_home: "Accueil", nav_catalogue: "Catalogue", nav_categories: "Catégories",
    nav_favorites: "Mes favoris", nav_dashboard: "Dashboard Admin",
    search_placeholder: "Rechercher un film...", search_catalogue: "Rechercher par titre ou réalisateur...",
    btn_login: "Connexion", btn_logout: "Déconnexion", btn_details: "Voir les détails",
    btn_details_short: "Détails", btn_add_fav: "+ Ajouter aux favoris", btn_remove_fav: "Retirer des favoris",
    btn_fav_add: "+ Favori", btn_fav_saved: "♥ Favori", btn_reset: "Réinitialiser",
    btn_add: "+ Ajouter", btn_export: "Exporter CSV", btn_save: "Enregistrer",
    btn_cancel: "Annuler", btn_confirm: "Confirmer", btn_edit: "Modifier", btn_delete: "Supprimer",
    btn_reset_data: "Réinitialiser les données",
    hero_badge: "Film à la une", sec_popular: "Films populaires", sec_recent: "Nouveautés",
    sec_top_rated: "Films les mieux notés", sec_by_category: "Films par catégories", see_all: "Tout voir →",
    catalogue_title: "Catalogue des films", categories_title: "Catégories & Genres",
    categories_subtitle: "Choisissez un genre pour explorer les films correspondants.",
    favorites_title: "Mes favoris", fav_table_title: "Gestion détaillée de mes favoris",
    fav_login_required: "Connectez-vous pour gérer vos films favoris.",
    login_title: "Connexion à CINORA", login_subtitle: "Accédez à vos favoris ou à l'espace administrateur.",
    label_email: "Adresse email", label_password: "Mot de passe", demo_accounts_title: "Comptes de démonstration :",
    admin_space: "Espace Admin", dashboard_title: "Dashboard Administrateur",
    tab_overview: "Tableau de bord", tab_films: "Films", tab_directors: "Réalisateurs",
    tab_users: "Utilisateurs", tab_categories: "Catégories", tab_favorites: "Favoris",
    period_all: "Toute l'année", period_day: "Jour", period_week: "Semaine", period_month: "Mois", period_year: "Année",
    kpi_films: "Total Films", kpi_users: "Total Utilisateurs", kpi_directors: "Total Réalisateurs",
    kpi_categories: "Total Catégories", kpi_favorites: "Total Favoris", kpi_avg_rating: "Note moyenne",
    chart_pie: "Répartition des films par genre (Pie)", chart_donut: "Répartition des favoris (Donut)",
    chart_bar: "Films par catégorie (Bar)", chart_line: "Évolution des films ajoutés (Line)",
    chart_area: "Évolution des statistiques (Area)",
    series_added: "Films ajoutés", series_views: "Vues", series_favorites: "Favoris",
    filter_all: "Tous", filter_all_genres: "Tous les genres", filter_all_years: "Toutes les années",
    filter_all_decades: "Toutes les décennies", filter_all_users: "Tous les utilisateurs",
    filter_all_priorities: "Toutes priorités", filter_all_nationalities: "Toutes nationalités",
    filter_all_generations: "Toutes générations", filter_all_roles: "Tous les rôles",
    filter_all_status: "Tous les statuts", filter_all_usage: "Utilisation",
    opt_with_films: "Avec films", opt_without_films: "Sans films",
    sort_rating_desc: "Note (décroissant)", sort_rating_asc: "Note (croissant)",
    sort_year_desc: "Année (récent)", sort_year_asc: "Année (ancien)", sort_title_asc: "Titre (A → Z)",
    col_poster: "Affiche", col_title: "Titre", col_category: "Catégorie", col_year: "Année",
    col_duration: "Durée", col_rating: "Note", col_user: "Utilisateur", col_priority: "Priorité",
    col_note: "Remarque", col_date: "Date", col_name: "Nom", col_nationality: "Nationalité",
    col_birth_year: "Naissance", col_films_count: "Films", col_role: "Rôle", col_status: "Statut",
    col_actions: "Actions", label_director: "Réalisateur", label_your_rating: "Votre note (/10)",
    label_films_count: "film(s)", label_poster_url: "URL de l'affiche", label_trailer_url: "URL bande-annonce YouTube",
    label_description: "Description", label_bio: "Biographie", label_color: "Couleur",
    status_active: "Actif", status_inactive: "Inactif",
    prio_high: "Haute", prio_medium: "Moyenne", prio_low: "Basse",
    search_table: "Rechercher...", label_per_page: "Afficher",
    msg_no_films: "Aucun film trouvé.", msg_no_results: "Aucun élément trouvé.",
    msg_no_trailer: "Aucune bande-annonce disponible pour ce film.",
    msg_fav_added: "Film ajouté aux favoris.", msg_fav_removed: "Film retiré des favoris.",
    msg_rating_saved: "Note enregistrée :", msg_login_to_rate: "Connectez-vous pour noter ce film.",
    msg_welcome: "Bienvenue", msg_logout_success: "Déconnexion réussie.",
    msg_saved: "Enregistrement réussi.", msg_deleted: "Élément supprimé.",
    msg_exported: "Export CSV téléchargé.", msg_data_reset: "Données réinitialisées avec succès.",
    err_admin_only: "Accès réservé aux administrateurs.",
    err_invalid_credentials: "Email ou mot de passe incorrect.",
    err_inactive_account: "Ce compte est désactivé.",
    err_email_invalid: "Veuillez saisir une adresse email valide.",
    err_password_short: "Mot de passe trop court (min. 4 caractères).",
    err_required: "Ce champ est obligatoire.",
    confirm_delete: "Voulez-vous vraiment supprimer cet élément ?",
    confirm_reset_data: "Réinitialiser toutes les données aux valeurs initiales ?",
    footer_text: "CINORA — Projet universitaire HTML5, CSS3, JavaScript ES6+, LocalStorage, Fetch API & Chart.js."
  },
  en: {
    nav_home: "Home", nav_catalogue: "Catalog", nav_categories: "Categories",
    nav_favorites: "My Favorites", nav_dashboard: "Admin Dashboard",
    search_placeholder: "Search a movie...", search_catalogue: "Search by title or director...",
    btn_login: "Sign In", btn_logout: "Sign Out", btn_details: "View Details",
    btn_details_short: "Details", btn_add_fav: "+ Add to Favorites", btn_remove_fav: "Remove Favorite",
    btn_fav_add: "+ Fav", btn_fav_saved: "♥ Saved", btn_reset: "Reset",
    btn_add: "+ Add New", btn_export: "Export CSV", btn_save: "Save",
    btn_cancel: "Cancel", btn_confirm: "Confirm", btn_edit: "Edit", btn_delete: "Delete",
    btn_reset_data: "Reset Data",
    hero_badge: "Featured Movie", sec_popular: "Popular Movies", sec_recent: "New Releases",
    sec_top_rated: "Top Rated Movies", sec_by_category: "Movies by Category", see_all: "See All →",
    catalogue_title: "Movie Catalog", categories_title: "Categories & Genres",
    categories_subtitle: "Pick a genre to browse matching movies.",
    favorites_title: "My Favorites", fav_table_title: "Manage My Favorites",
    fav_login_required: "Please sign in to manage your favorite movies.",
    login_title: "Sign in to CINORA", login_subtitle: "Access your favorites or the admin dashboard.",
    label_email: "Email address", label_password: "Password", demo_accounts_title: "Demo accounts:",
    admin_space: "Admin Space", dashboard_title: "Admin Dashboard",
    tab_overview: "Overview", tab_films: "Movies", tab_directors: "Directors",
    tab_users: "Users", tab_categories: "Categories", tab_favorites: "Favorites",
    period_all: "Full Year", period_day: "Day", period_week: "Week", period_month: "Month", period_year: "Year",
    kpi_films: "Total Movies", kpi_users: "Total Users", kpi_directors: "Total Directors",
    kpi_categories: "Total Categories", kpi_favorites: "Total Favorites", kpi_avg_rating: "Avg. Rating",
    chart_pie: "Movies by Genre (Pie)", chart_donut: "Favorites Distribution (Donut)",
    chart_bar: "Movies by Category (Bar)", chart_line: "Movies Added Over Time (Line)",
    chart_area: "Platform Stats Evolution (Area)",
    series_added: "Movies Added", series_views: "Views", series_favorites: "Favorites",
    filter_all: "All", filter_all_genres: "All genres", filter_all_years: "All years",
    filter_all_decades: "All decades", filter_all_users: "All users",
    filter_all_priorities: "All priorities", filter_all_nationalities: "All nationalities",
    filter_all_generations: "All generations", filter_all_roles: "All roles",
    filter_all_status: "All statuses", filter_all_usage: "Usage",
    opt_with_films: "With movies", opt_without_films: "Empty",
    sort_rating_desc: "Rating (High → Low)", sort_rating_asc: "Rating (Low → High)",
    sort_year_desc: "Year (Newest)", sort_year_asc: "Year (Oldest)", sort_title_asc: "Title (A → Z)",
    col_poster: "Poster", col_title: "Title", col_category: "Category", col_year: "Year",
    col_duration: "Duration", col_rating: "Rating", col_user: "User", col_priority: "Priority",
    col_note: "Note", col_date: "Date", col_name: "Name", col_nationality: "Nationality",
    col_birth_year: "Born", col_films_count: "Movies", col_role: "Role", col_status: "Status",
    col_actions: "Actions", label_director: "Director", label_your_rating: "Your rating (/10)",
    label_films_count: "movie(s)", label_poster_url: "Poster URL", label_trailer_url: "YouTube trailer URL",
    label_description: "Description", label_bio: "Biography", label_color: "Color",
    status_active: "Active", status_inactive: "Inactive",
    prio_high: "High", prio_medium: "Medium", prio_low: "Low",
    search_table: "Search...", label_per_page: "Show",
    msg_no_films: "No movies found.", msg_no_results: "No records found.",
    msg_no_trailer: "No trailer available for this movie.",
    msg_fav_added: "Movie added to favorites.", msg_fav_removed: "Movie removed from favorites.",
    msg_rating_saved: "Rating saved:", msg_login_to_rate: "Sign in to rate this movie.",
    msg_welcome: "Welcome", msg_logout_success: "Signed out successfully.",
    msg_saved: "Saved successfully.", msg_deleted: "Record deleted.",
    msg_exported: "CSV exported.", msg_data_reset: "Data reset to defaults.",
    err_admin_only: "Admin access required.",
    err_invalid_credentials: "Invalid email or password.",
    err_inactive_account: "This account is inactive.",
    err_email_invalid: "Please enter a valid email.",
    err_password_short: "Password too short (min. 4 chars).",
    err_required: "This field is required.",
    confirm_delete: "Are you sure you want to delete this item?",
    confirm_reset_data: "Reset all data back to initial defaults?",
    footer_text: "CINORA — University project built with HTML5, CSS3, Vanilla JS ES6+, LocalStorage, Fetch API & Chart.js."
  },
  ar: {
    nav_home: "الرئيسية", nav_catalogue: "الأفلام", nav_categories: "الفئات",
    nav_favorites: "المفضلة", nav_dashboard: "لوحة التحكم",
    search_placeholder: "ابحث عن فيلم...", search_catalogue: "ابحث بالعنوان أو المخرج...",
    btn_login: "تسجيل الدخول", btn_logout: "تسجيل الخروج", btn_details: "عرض التفاصيل",
    btn_details_short: "التفاصيل", btn_add_fav: "+ أضف للمفضلة", btn_remove_fav: "إزالة من المفضلة",
    btn_fav_add: "+ مفضلة", btn_fav_saved: "♥ مضاف", btn_reset: "إعادة ضبط",
    btn_add: "+ إضافة", btn_export: "تصدير CSV", btn_save: "حفظ",
    btn_cancel: "إلغاء", btn_confirm: "تأكيد", btn_edit: "تعديل", btn_delete: "حذف",
    btn_reset_data: "إعادة ضبط البيانات",
    hero_badge: "فيلم مميز", sec_popular: "الأفلام الشائعة", sec_recent: "أحدث الإضافات",
    sec_top_rated: "الأعلى تقييماً", sec_by_category: "أفلام حسب الفئة", see_all: "عرض الكل ←",
    catalogue_title: "كتالوج الأفلام", categories_title: "الفئات والتصنيفات",
    categories_subtitle: "اختر تصنيفاً لاستكشاف الأفلام المطابقة.",
    favorites_title: "أفلامي المفضلة", fav_table_title: "إدارة قائمة المفضلة",
    fav_login_required: "يرجى تسجيل الدخول لإدارة أفلامك المفضلة.",
    login_title: "تسجيل الدخول إلى CINORA", login_subtitle: "ادخل إلى مفضلاتك أو لوحة الإدارة.",
    label_email: "البريد الإلكتروني", label_password: "كلمة المرور", demo_accounts_title: "حسابات التجربة:",
    admin_space: "فضاء الإدارة", dashboard_title: "لوحة تحكم المدير",
    tab_overview: "نظرة عامة", tab_films: "الأفلام", tab_directors: "المخرجون",
    tab_users: "المستخدمون", tab_categories: "الفئات", tab_favorites: "المفضلة",
    period_all: "كل السنة", period_day: "يوم", period_week: "أسبوع", period_month: "شهر", period_year: "سنة",
    kpi_films: "إجمالي الأفلام", kpi_users: "إجمالي المستخدمين", kpi_directors: "إجمالي المخرجين",
    kpi_categories: "إجمالي الفئات", kpi_favorites: "إجمالي المفضلة", kpi_avg_rating: "متوسط التقييم",
    chart_pie: "توزيع الأفلام حسب الفئة (Pie)", chart_donut: "توزيع المفضلة (Donut)",
    chart_bar: "عدد الأفلام لكل فئة (Bar)", chart_line: "تطور إضافة الأفلام (Line)",
    chart_area: "تطور الإحصائيات (Area)",
    series_added: "أفلام مضافة", series_views: "المشاهدات", series_favorites: "المفضلة",
    filter_all: "الكل", filter_all_genres: "كل الفئات", filter_all_years: "كل السنوات",
    filter_all_decades: "كل العقود", filter_all_users: "كل المستخدمين",
    filter_all_priorities: "كل الأولويات", filter_all_nationalities: "كل الجنسيات",
    filter_all_generations: "كل الأجيال", filter_all_roles: "كل الأدوار",
    filter_all_status: "كل الحالات", filter_all_usage: "الاستخدام",
    opt_with_films: "بها أفلام", opt_without_films: "فارغة",
    sort_rating_desc: "التقييم (الأعلى)", sort_rating_asc: "التقييم (الأدنى)",
    sort_year_desc: "السنة (الأحدث)", sort_year_asc: "السنة (الأقدم)", sort_title_asc: "العنوان (أ - ي)",
    col_poster: "الملصق", col_title: "العنوان", col_category: "الفئة", col_year: "السنة",
    col_duration: "المدة", col_rating: "التقييم", col_user: "المستخدم", col_priority: "الأولوية",
    col_note: "ملاحظة", col_date: "التاريخ", col_name: "الاسم", col_nationality: "الجنسية",
    col_birth_year: "الميلاد", col_films_count: "الأفلام", col_role: "الدور", col_status: "الحالة",
    col_actions: "إجراءات", label_director: "المخرج", label_your_rating: "تقييمك (/10)",
    label_films_count: "فيلم", label_poster_url: "رابط الملصق", label_trailer_url: "رابط الإعلان YouTube",
    label_description: "الوصف", label_bio: "نبذة", label_color: "اللون",
    status_active: "نشط", status_inactive: "غير نشط",
    prio_high: "عالية", prio_medium: "متوسطة", prio_low: "منخفضة",
    search_table: "بحث...", label_per_page: "عرض",
    msg_no_films: "لم يتم العثور على أفلام.", msg_no_results: "لا توجد نتائج.",
    msg_no_trailer: "لا يوجد إعلان متاح لهذا الفيلم.",
    msg_fav_added: "تمت إضافة الفيلم إلى المفضلة.", msg_fav_removed: "تمت إزالة الفيلم من المفضلة.",
    msg_rating_saved: "تم حفظ التقييم:", msg_login_to_rate: "سجل الدخول لتقييم هذا الفيلم.",
    msg_welcome: "مرحباً", msg_logout_success: "تم تسجيل الخروج بنجاح.",
    msg_saved: "تم الحفظ بنجاح.", msg_deleted: "تم الحذف بنجاح.",
    msg_exported: "تم تحميل ملف CSV.", msg_data_reset: "تمت إعادة ضبط البيانات بنجاح.",
    err_admin_only: "هذا القسم مخصص للمدير فقط.",
    err_invalid_credentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    err_inactive_account: "هذا الحساب غير نشط.",
    err_email_invalid: "يرجى إدخال بريد إلكتروني صحيح.",
    err_password_short: "كلمة المرور قصيرة جداً.",
    err_required: "هذا الحقل إجباري.",
    confirm_delete: "هل أنت متأكد من حذف هذا العنصر؟",
    confirm_reset_data: "هل تريد إعادة ضبط جميع البيانات إلى الوضع الأصلي؟",
    footer_text: "CINORA — مشروع جامعي مبني بـ HTML5 و CSS3 و JavaScript ES6+ و LocalStorage و Fetch API و Chart.js."
  }
};

// Traduit une clé selon la langue active
const t = (key) => I18N[getLang()]?.[key] || I18N.fr[key] || key;

// Protège contre les injections HTML lors de l'affichage
const escapeHTML = (str = "") => String(str)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

// Applique la langue choisie et la direction RTL pour l'arabe
const applyLanguage = (lang) => {
  setLang(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelector("#lang-select").value = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  updateAuthUI();
  refreshPublicViews();
  if (isAdmin() && document.querySelector("#section-dashboard").classList.contains("active")) {
    refreshAllAdminTabs();
    renderDashboard();
  }
};

// Applique le thème sombre ou clair
const applyTheme = (theme) => {
  setTheme(theme);
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelector("#theme-toggle").textContent = theme === "dark" ? "🌙" : "☀️";
  if (isAdmin() && document.querySelector("#section-dashboard").classList.contains("active")) {
    renderDashboard();
  }
};

// Notification Toast temporaire
const showToast = (message, type = "info") => {
  const container = document.querySelector("#toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
};

// ---- Modales réutilisables ----
const openModal = (title, bodyContent, footerButtons = []) => {
  document.querySelector("#modal-title").textContent = title;
  const body = document.querySelector("#modal-body");
  const footer = document.querySelector("#modal-footer");
  body.innerHTML = "";
  footer.innerHTML = "";

  if (typeof bodyContent === "string") {
    body.innerHTML = bodyContent;
  } else {
    body.appendChild(bodyContent);
  }

  footerButtons.forEach((btn) => footer.appendChild(btn));

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn btn-secondary";
  closeBtn.textContent = t("btn_cancel");
  closeBtn.addEventListener("click", closeModal);
  footer.appendChild(closeBtn);

  document.querySelector("#modal-close").onclick = closeModal;
  document.querySelector("#modal-backdrop").hidden = false;
};

const closeModal = () => {
  document.querySelector("#modal-backdrop").hidden = true;
};

// Modale de confirmation retournant une Promise<boolean>
const confirmAction = (message) => new Promise((resolve) => {
  const okBtn = document.createElement("button");
  okBtn.type = "button";
  okBtn.className = "btn btn-danger";
  okBtn.textContent = t("btn_confirm");
  okBtn.addEventListener("click", () => {
    closeModal();
    resolve(true);
  });

  openModal(t("btn_confirm"), `<p>${escapeHTML(message)}</p>`, [okBtn]);
  document.querySelector("#modal-close").onclick = () => { closeModal(); resolve(false); };
  document.querySelector("#modal-footer .btn-secondary").onclick = () => { closeModal(); resolve(false); };
});

// Modale simple d'affichage de détails clé / valeur
const openDetailsModal = (title, pairs) => {
  const html = pairs.map(([label, val]) => `
    <div style="margin-bottom:0.7rem;">
      <strong class="muted small">${escapeHTML(label)} :</strong><br>
      <span>${escapeHTML(val)}</span>
    </div>
  `).join("");
  openModal(title, html);
};

// ---- Moteur CRUD réutilisable pour les 5 entités ----
const createCrudTable = (host, config) => {
  if (!host) return;
  const state = {
    search: "",
    filter1: "",
    filter2: "",
    sortKey: "",
    sortDir: "asc",
    page: 1,
    pageSize: 10
  };

  const getFilteredSorted = () => {
    let items = getAll(config.entity);
    if (config.baseFilter) items = items.filter(config.baseFilter);

    if (state.search) {
      const q = state.search.toLowerCase();
      items = items.filter((item) => config.searchFields(item).toLowerCase().includes(q));
    }
    if (state.filter1 && config.filters[0]) {
      items = items.filter((item) => config.filters[0].match(item, state.filter1));
    }
    if (state.filter2 && config.filters[1]) {
      items = items.filter((item) => config.filters[1].match(item, state.filter2));
    }

    if (state.sortKey) {
      const col = config.columns.find((c) => c.key === state.sortKey);
      if (col?.getValue) {
        items = [...items].sort((a, b) => {
          const va = col.getValue(a);
          const vb = col.getValue(b);
          const cmp = typeof va === "number" && typeof vb === "number"
            ? va - vb
            : String(va).localeCompare(String(vb));
          return state.sortDir === "asc" ? cmp : -cmp;
        });
      }
    }
    return items;
  };

  // Ouvre le formulaire d'ajout ou de modification avec validation
  const openFormModal = (existingItem = null) => {
    const fields = config.formFields();
    const form = document.createElement("form");
    form.className = "form-grid";
    form.noValidate = true;

    fields.forEach((f) => {
      const group = document.createElement("div");
      group.className = `form-group ${f.full ? "full" : ""}`;
      const val = existingItem ? (existingItem[f.name] ?? "") : (f.value ?? "");

      let inputHTML = "";
      if (f.type === "select") {
        inputHTML = `<select name="${f.name}" class="select">${f.options.map((o) =>
          `<option value="${escapeHTML(o.value)}" ${String(val) === String(o.value) ? "selected" : ""}>${escapeHTML(o.label)}</option>`
        ).join("")}</select>`;
      } else if (f.type === "textarea") {
        inputHTML = `<textarea name="${f.name}" class="textarea">${escapeHTML(val)}</textarea>`;
      } else {
        inputHTML = `<input name="${f.name}" type="${f.type || "text"}" class="input" value="${escapeHTML(val)}"
          ${f.min !== undefined ? `min="${f.min}"` : ""} ${f.max !== undefined ? `max="${f.max}"` : ""} ${f.step ? `step="${f.step}"` : ""}>`;
      }

      group.innerHTML = `<label>${escapeHTML(f.label)}${f.required ? " *" : ""}</label>${inputHTML}<small class="error-msg"></small>`;
      form.appendChild(group);
    });

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn btn-primary";
    saveBtn.textContent = t("btn_save");
    saveBtn.addEventListener("click", () => {
      let valid = true;
      const values = {};

      fields.forEach((f) => {
        const el = form.elements[f.name];
        const err = el.parentElement.querySelector(".error-msg");
        err.textContent = "";
        const v = el.value.trim();

        if (f.required && !v) {
          err.textContent = t("err_required");
          valid = false;
        } else if (f.type === "email" && v && !v.includes("@")) {
          err.textContent = t("err_email_invalid");
          valid = false;
        } else if (f.type === "number" && v && (Number(v) < (f.min ?? -Infinity) || Number(v) > (f.max ?? Infinity))) {
          err.textContent = `${f.min} – ${f.max}`;
          valid = false;
        }
        values[f.name] = v;
      });

      if (!valid) return;
      const finalData = config.normalizeForm ? config.normalizeForm(values) : values;

      if (existingItem) {
        updateItem(config.entity, existingItem.id, finalData);
      } else {
        addItem(config.entity, finalData);
      }

      closeModal();
      showToast(t("msg_saved"), "success");
      drawTable();
      if (config.onChange) config.onChange();
    });

    openModal(`${existingItem ? t("btn_edit") : t("btn_add")} — ${config.title || t("tab_favorites")}`, form, [saveBtn]);
  };

  // Structure initiale du composant CRUD
  host.innerHTML = `
    <div class="${config.title ? "panel" : ""}">
      ${config.title ? `<div class="panel-header"><h2>${escapeHTML(config.title)}</h2><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-crud="export">${t("btn_export")}</button><button type="button" class="btn btn-primary btn-sm" data-crud="add">${t("btn_add")}</button></div></div>` : `<div class="panel-header"><span></span><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-crud="export">${t("btn_export")}</button><button type="button" class="btn btn-primary btn-sm" data-crud="add">${t("btn_add")}</button></div></div>`}
      <div class="crud-toolbar">
        <input type="search" class="input" data-crud="search" placeholder="${t("search_table")}">
        <select class="select" data-crud="filter1"><option value="">${escapeHTML(config.filters[0].label)}</option>${config.filters[0].options.map((o) => `<option value="${escapeHTML(o.value)}">${escapeHTML(o.label)}</option>`).join("")}</select>
        <select class="select" data-crud="filter2"><option value="">${escapeHTML(config.filters[1].label)}</option>${config.filters[1].options.map((o) => `<option value="${escapeHTML(o.value)}">${escapeHTML(o.label)}</option>`).join("")}</select>
        <select class="select" data-crud="pagesize">
          <option value="10">10 / page</option>
          <option value="25">25 / page</option>
          <option value="50">50 / page</option>
        </select>
      </div>
      <div class="table-wrap"><table class="data-table"><thead></thead><tbody></tbody></table></div>
      <div class="pagination-bar"><span data-crud="info" class="muted"></span><div class="page-controls" data-crud="pager"></div></div>
    </div>
  `;

  const drawTable = () => {
    const items = getFilteredSorted();
    const totalPages = Math.max(1, Math.ceil(items.length / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * state.pageSize;
    const pageItems = items.slice(start, start + state.pageSize);

    // En-têtes avec tri asc/desc
    const thead = host.querySelector("thead");
    thead.innerHTML = `<tr>${config.columns.map((c) => {
      const sortable = c.sortable !== false;
      const arrow = state.sortKey === c.key ? (state.sortDir === "asc" ? " ▲" : " ▼") : "";
      return `<th ${sortable ? `class="sortable" data-sort="${c.key}"` : ""}>${escapeHTML(c.label)}${arrow}</th>`;
    }).join("")}<th>${t("col_actions")}</th></tr>`;

    // Lignes du tableau
    const tbody = host.querySelector("tbody");
    if (!pageItems.length) {
      tbody.innerHTML = `<tr><td colspan="${config.columns.length + 1}" style="text-align:center;" class="muted">${t("msg_no_results")}</td></tr>`;
    } else {
      tbody.innerHTML = pageItems.map((item) => `
        <tr>
          ${config.columns.map((c) => `<td>${c.render ? c.render(item) : escapeHTML(c.getValue(item))}</td>`).join("")}
          <td>
            <div class="row-actions">
              <button type="button" class="btn btn-secondary btn-xs" data-row="details" data-id="${item.id}" title="${t("btn_details")}">👁</button>
              <button type="button" class="btn btn-secondary btn-xs" data-row="edit" data-id="${item.id}" title="${t("btn_edit")}">✎</button>
              <button type="button" class="btn btn-danger btn-xs" data-row="delete" data-id="${item.id}" title="${t("btn_delete")}">🗑</button>
            </div>
          </td>
        </tr>
      `).join("");
    }

    // Informations et boutons pagination
    host.querySelector('[data-crud="info"]').textContent = `${items.length} • Page ${state.page} / ${totalPages}`;
    const pager = host.querySelector('[data-crud="pager"]');
    pager.innerHTML = `
      <button type="button" class="btn btn-secondary btn-xs" data-page="prev" ${state.page <= 1 ? "disabled" : ""}>‹</button>
      <button type="button" class="btn btn-secondary btn-xs" data-page="next" ${state.page >= totalPages ? "disabled" : ""}>›</button>
    `;
  };

  // Événements de la barre d'outils
  host.querySelector('[data-crud="search"]').addEventListener("input", (e) => { state.search = e.target.value; state.page = 1; drawTable(); });
  host.querySelector('[data-crud="filter1"]').addEventListener("change", (e) => { state.filter1 = e.target.value; state.page = 1; drawTable(); });
  host.querySelector('[data-crud="filter2"]').addEventListener("change", (e) => { state.filter2 = e.target.value; state.page = 1; drawTable(); });
  host.querySelector('[data-crud="pagesize"]').addEventListener("change", (e) => { state.pageSize = Number(e.target.value); state.page = 1; drawTable(); });
  host.querySelector('[data-crud="add"]').addEventListener("click", () => openFormModal());
  host.querySelector('[data-crud="export"]').addEventListener("click", () => {
    exportToCSV(config.exportName, config.csvHeaders, getFilteredSorted().map(config.csvRow));
    showToast(t("msg_exported"), "success");
  });

  // Event Delegation pour le tri, la pagination et les actions des lignes
  host.onclick = async (e) => {
    const sortTh = e.target.closest("[data-sort]");
    if (sortTh) {
      const key = sortTh.dataset.sort;
      state.sortDir = state.sortKey === key && state.sortDir === "asc" ? "desc" : "asc";
      state.sortKey = key;
      drawTable();
      return;
    }

    const pageBtn = e.target.closest("[data-page]");
    if (pageBtn && !pageBtn.disabled) {
      state.page += pageBtn.dataset.page === "next" ? 1 : -1;
      drawTable();
      return;
    }

    const actionBtn = e.target.closest("[data-row]");
    if (!actionBtn) return;
    const item = getById(config.entity, actionBtn.dataset.id);
    if (!item) return;

    if (actionBtn.dataset.row === "details" && config.onDetails) config.onDetails(item);
    if (actionBtn.dataset.row === "edit") openFormModal(item);
    if (actionBtn.dataset.row === "delete") {
      const ok = await confirmAction(t("confirm_delete"));
      if (!ok) return;
      deleteItem(config.entity, item.id);
      showToast(t("msg_deleted"), "success");
      drawTable();
      if (config.onChange) config.onChange();
    }
  };

  drawTable();
};

// ---- Navigation entre les sections ----
const showSection = (name) => {
  // Protection de l'accès au dashboard administrateur côté interface
  if (name === "dashboard" && !isAdmin()) {
    showToast(t("err_admin_only"), "error");
    name = isLoggedIn() ? "home" : "login";
  }

  document.querySelectorAll(".page-section").forEach((s) => s.classList.remove("active"));
  document.querySelector(`#section-${name}`)?.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === name);
  });

  document.querySelector("#nav-links").classList.remove("open");

  if (name === "home") renderHomePage();
  if (name === "catalogue") renderCatalogue();
  if (name === "categories") renderCategoriesPage();
  if (name === "favorites") renderFavoritesPage();
  if (name === "dashboard") {
    renderDashboard();
    refreshAllAdminTabs();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};

const refreshPublicViews = () => {
  renderHomePage();
  renderCatalogue();
  renderCategoriesPage();
  if (document.querySelector("#section-favorites").classList.contains("active")) renderFavoritesPage();
};

const refreshAllAdminTabs = () => {
  renderAdminFilms();
  renderAdminDirectors();
  renderAdminUsers();
  renderAdminCategories();
  renderAdminFavorites();
};

// ---- Initialisation globale de l'application ----
document.addEventListener("DOMContentLoaded", async () => {
  await initStorage();
  applyTheme(getTheme());
  applyLanguage(getLang());

  initAuthEvents();
  initDashboardEvents();

  // Navigation par Event Delegation
  document.addEventListener("click", (e) => {
    const navEl = e.target.closest("[data-nav]");
    if (navEl) {
      e.preventDefault();
      showSection(navEl.dataset.nav);
      return;
    }

    // Actions globales sur les cartes de films (Event Delegation)
    const cardAction = e.target.closest("[data-action]");
    if (cardAction) {
      const { action, id } = cardAction.dataset;
      if (action === "details") openFilmDetailsModal(id);
      if (action === "toggle-fav") toggleFavoriteFilm(id);
    }
  });

  // Onglets Admin
  document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.adminTab;
      document.querySelectorAll("[data-admin-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".admin-tab").forEach((tEl) => tEl.classList.toggle("active", tEl.id === `admin-tab-${tab}`));
      if (tab === "overview") renderDashboard();
    });
  });

  // Recherche depuis la barre de navigation
  document.querySelector("#nav-search").addEventListener("input", (e) => {
    document.querySelector("#cat-search").value = e.target.value;
    if (!document.querySelector("#section-catalogue").classList.contains("active")) {
      showSection("catalogue");
    } else {
      renderCatalogue();
    }
  });

  // Filtres et tri du Catalogue
  ["#cat-search", "#cat-filter-genre", "#cat-filter-year", "#cat-sort"].forEach((sel) => {
    document.querySelector(sel).addEventListener("input", renderCatalogue);
    document.querySelector(sel).addEventListener("change", renderCatalogue);
  });
  document.querySelector("#cat-reset-btn").addEventListener("click", () => {
    document.querySelector("#cat-search").value = "";
    document.querySelector("#cat-filter-genre").value = "";
    document.querySelector("#cat-filter-year").value = "";
    document.querySelector("#cat-sort").value = "rating-desc";
    renderCatalogue();
  });

  // Langue, Thème, Menu mobile et fermeture de modale
  document.querySelector("#lang-select").addEventListener("change", (e) => applyLanguage(e.target.value));
  document.querySelector("#theme-toggle").addEventListener("click", () => applyTheme(getTheme() === "dark" ? "light" : "dark"));
  document.querySelector("#menu-toggle").addEventListener("click", () => document.querySelector("#nav-links").classList.toggle("open"));
  document.querySelector("#modal-close").addEventListener("click", closeModal);
  document.querySelector("#modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop") closeModal();
  });

  showSection("home");
});
