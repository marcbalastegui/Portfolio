// Cambia de perfil, abre y cierra el editor y vuelve al principio
(() => {
    let perfil = 'marc', abierto = window.innerWidth > 860;
    const botonEditor = document.getElementById('demo-editor');
    function pintar() {
        toggleEditMode(false);
        currentProfileData = structuredClone(DEMO_PROFILES[perfil]);
        applyProfileDataToUI(currentProfileData);
        if (abierto) btnEditProfile.click();
        botonEditor.setAttribute('aria-pressed', abierto);
        document.querySelectorAll('[data-perfil]').forEach(b => b.setAttribute('aria-pressed', b.dataset.perfil === perfil));
        window.scrollTo(0, 0);
    }
    document.querySelectorAll('[data-perfil]').forEach(b => b.addEventListener('click', () => { perfil = b.dataset.perfil; pintar(); }));
    document.getElementById('demo-reset').addEventListener('click', pintar);
    botonEditor.addEventListener('click', () => {
        if (abierto) {                    // cerrar sin perder lo que haya hecho
            Object.assign(currentProfileData, profileEditor.result(), { userName: profileNameEdit.value, bio: document.getElementById('profile-bio-edit').value,
                accentColor: tempAccentColor, avatarData: tempAvatarData, bannerData: tempBannerData });
            toggleEditMode(false);
            applyProfileDataToUI(currentProfileData);
        } else btnEditProfile.click();
        abierto = !abierto;
        botonEditor.setAttribute('aria-pressed', abierto);
    });
    // profile.js carga los datos al arrancar: cuando estén, se pinta el perfil
    const espera = setInterval(() => { if (profileItems.albums.length) { clearInterval(espera); pintar(); } }, 30);
})();
