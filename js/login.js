window.confirmLogin = async function () {
    const errorEl = document.getElementById("login-error");
    const btnEl = document.getElementById("login-confirm-btn");
    const senha = document.getElementById("login-password").value;
    const fbConfigured = (typeof isFirebaseConfigured === "function") && isFirebaseConfigured(getFirebaseConfig());

    // ── Modo com Firebase: login real via Firebase Authentication ──
    if (fbConfigured) {
        const emailEl = document.getElementById("login-email");
        const email = emailEl ? emailEl.value.trim() : "";
        if (!email || !senha) { errorEl.textContent = "Preencha e-mail e senha."; return; }

        errorEl.textContent = "";
        if (btnEl) { btnEl.disabled = true; btnEl.textContent = "Entrando..."; }
        try {
            await firebase.auth().signInWithEmailAndPassword(email, senha);
            // onAuthStateChanged libera o admin e atualiza o header automaticamente
            document.getElementById("admin-login-modal").classList.remove("active");
            document.getElementById("login-password").value = "";
            showToast("✅ Acesso liberado!");
        } catch (e) {
            console.error("Erro de login Firebase:", e);
            const code = e && e.code;
            let msg = "E-mail ou senha incorretos.";
            if (code === "auth/invalid-email") msg = "E-mail inválido.";
            if (code === "auth/too-many-requests") msg = "Muitas tentativas. Aguarde um pouco e tente de novo.";
            if (code === "auth/user-disabled") msg = "Este usuário foi desativado.";
            errorEl.textContent = msg;
            document.getElementById("login-password").value = "";
        } finally {
            if (btnEl) { btnEl.disabled = false; btnEl.textContent = "Entrar"; }
        }
        return;
    }

    // ── Modo sem Firebase: catálogo só local neste navegador, sem nuvem ──
    if (!senha) { errorEl.textContent = "Digite a senha."; return; }
    if (CLIENT_CONFIG.adminPassword === "TROCAR_SENHA") {
        errorEl.textContent = "Defina a senha do admin em CLIENT_CONFIG.adminPassword (no código).";
        return;
    }
    if (senha === CLIENT_CONFIG.adminPassword) {
        _adminUnlocked = true;
        document.getElementById("admin-login-modal").classList.remove("active");
        document.getElementById("login-password").value = "";
        errorEl.textContent = "";
        showToast("✅ Acesso liberado!");
        renderHeader();
        window.lucide?.createIcons();
    } else {
        errorEl.textContent = "Senha incorreta.";
        document.getElementById("login-password").value = "";
    }
};
