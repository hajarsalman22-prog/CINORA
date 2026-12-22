/* ======================================================
   auth.js — Authentification, rôles (Admin / User)
   et sauvegarde de la session dans LocalStorage
   ====================================================== */

// Récupère l'utilisateur connecté depuis LocalStorage
const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch (e) {
    return null;
  }
};

const isLoggedIn = () => Boolean(getCurrentUser());
const isAdmin = () => getCurrentUser()?.role === "admin";

// Connexion par email et mot de passe
const login = (email, password) => {
  const cleanEmail = email.trim().toLowerCase();
  const user = getAll("users").find(
    (u) => u.email.toLowerCase() === cleanEmail && u.password === password
  );
  if (!user) return { ok: false, error: t("err_invalid_credentials") };
  if (user.status === "inactive") return { ok: false, error: t("err_inactive_account") };

  const session = { id: user.id, name: user.name, email: user.email, role: user.role };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  updateAuthUI();
  return { ok: true, user: session };
};

// Déconnexion
const logout = () => {
  localStorage.removeItem(SESSION_KEY);
  updateAuthUI();
  showToast(t("msg_logout_success"), "success");
  showSection("home");
};

// Adapte la barre de navigation selon l'état de connexion et le rôle
const updateAuthUI = () => {
  const user = getCurrentUser();
  const authArea = document.querySelector("#auth-area");
  const adminLinks = document.querySelectorAll("[data-admin-only]");
  const authLinks = document.querySelectorAll("[data-auth-only]");

  adminLinks.forEach((el) => { el.hidden = !isAdmin(); });
  authLinks.forEach((el) => { el.hidden = !user; });

  authArea.innerHTML = "";
  if (!user) {
    const loginBtn = document.createElement("button");
    loginBtn.type = "button";
    loginBtn.className = "btn btn-primary btn-sm";
    loginBtn.dataset.nav = "login";
    loginBtn.textContent = t("btn_login");
    authArea.appendChild(loginBtn);
    return;
  }

  const chip = document.createElement("span");
  chip.className = "user-chip";
  chip.innerHTML = `${escapeHTML(user.name.split(" ")[0])} <span class="role-tag">${escapeHTML(user.role)}</span>`;

  const logoutBtn = document.createElement("button");
  logoutBtn.type = "button";
  logoutBtn.className = "btn btn-secondary btn-sm";
  logoutBtn.textContent = t("btn_logout");
  logoutBtn.addEventListener("click", logout);

  authArea.appendChild(chip);
  authArea.appendChild(logoutBtn);
};

// Initialise les événements du formulaire de connexion
const initAuthEvents = () => {
  const form = document.querySelector("#login-form");
  const emailInput = document.querySelector("#login-email");
  const passInput = document.querySelector("#login-password");
  const emailErr = document.querySelector("#login-email-error");
  const passErr = document.querySelector("#login-password-error");
  const globalErr = document.querySelector("#login-global-error");

  document.querySelector("#fill-admin").addEventListener("click", () => {
    emailInput.value = "admin@app.com";
    passInput.value = "admin123";
    globalErr.textContent = "";
  });

  document.querySelector("#fill-user").addEventListener("click", () => {
    emailInput.value = "user@app.com";
    passInput.value = "user123";
    globalErr.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    emailErr.textContent = "";
    passErr.textContent = "";
    globalErr.textContent = "";

    const email = emailInput.value.trim();
    const pass = passInput.value;
    let valid = true;

    if (!email || !email.includes("@")) {
      emailErr.textContent = t("err_email_invalid");
      valid = false;
    }
    if (!pass || pass.length < 4) {
      passErr.textContent = t("err_password_short");
      valid = false;
    }
    if (!valid) return;

    const result = login(email, pass);
    if (!result.ok) {
      globalErr.textContent = result.error;
      return;
    }

    form.reset();
    showToast(`${t("msg_welcome")} ${result.user.name} !`, "success");
    showSection(result.user.role === "admin" ? "dashboard" : "home");
  });
};
