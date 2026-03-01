/**
 * base-url.js
 * Détecte automatiquement l'environnement (GitHub Pages, local, Genspark)
 * et corrige tous les chemins relatifs des images et vidéos.
 *
 * À MODIFIER : remplacez 'VOTRE-USERNAME' et 'VOTRE-REPO' par vos vraies valeurs GitHub.
 * Ex: username = 'youssef-elmaachi', repo = 'portfolio'
 * => baseURL = 'https://youssef-elmaachi.github.io/portfolio/'
 */

(function () {
    // ============================================================
    // ⚙️  CONFIGURATION — modifiez ces deux lignes UNIQUEMENT
    // ============================================================
    const GITHUB_USERNAME = 'VOTRE-USERNAME'; // ex: 'youssef-elmaachi'
    const GITHUB_REPO     = 'VOTRE-REPO';     // ex: 'portfolio'
    // ============================================================

    const hostname = window.location.hostname;
    const isGithubPages = hostname.endsWith('github.io');
    const isLocal = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '';

    // Sur GitHub Pages, le chemin de base est /<nom-du-repo>/
    // Sur local ou Genspark, les chemins relatifs fonctionnent déjà
    if (!isGithubPages) return;

    const baseURL = `https://${GITHUB_USERNAME}.github.io/${GITHUB_REPO}/`;

    /**
     * Corrige un attribut src ou href si le chemin est relatif
     */
    function fixSrc(element, attr) {
        const val = element.getAttribute(attr);
        if (!val) return;
        // Ne pas toucher aux liens absolus (http, https, data:, #, mailto:)
        if (/^(https?:|data:|#|mailto:|tel:)/.test(val)) return;
        element.setAttribute(attr, baseURL + val);
    }

    function fixAllMedia() {
        // Images
        document.querySelectorAll('img[src]').forEach(el => fixSrc(el, 'src'));
        // Vidéos (source)
        document.querySelectorAll('video source[src]').forEach(el => fixSrc(el, 'src'));
        // Vidéos avec src direct
        document.querySelectorAll('video[src]').forEach(el => fixSrc(el, 'src'));
        // Liens favicon / preload / apple-touch
        document.querySelectorAll('link[href]').forEach(el => {
            const rel = (el.getAttribute('rel') || '').toLowerCase();
            if (rel.includes('icon') || rel.includes('preload') || rel === 'stylesheet') {
                const href = el.getAttribute('href');
                if (href && !href.startsWith('http') && !href.startsWith('//')) {
                    fixSrc(el, 'href');
                }
            }
        });
        // CSS background-image inline styles — rechargement des vidéos
        document.querySelectorAll('video').forEach(v => v.load());
    }

    // Lancer dès que le DOM est prêt
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fixAllMedia);
    } else {
        fixAllMedia();
    }
})();
