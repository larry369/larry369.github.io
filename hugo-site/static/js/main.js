// Theme (default: dark)
var light = localStorage.getItem('theme') === 'light';
var btn = document.getElementById('themeBtn');
function applyTheme() {
    document.documentElement.setAttribute('data-theme', light ? 'light' : 'dark');
    if (btn) btn.innerHTML = light ? '\u263E' : '\u2600';
}
applyTheme();
if (btn) {
    btn.addEventListener('click', function () {
        light = !light;
        localStorage.setItem('theme', light ? 'light' : 'dark');
        applyTheme();
    });
}

// Mobile menu
var mobileBtn = document.getElementById('mobileMenuBtn');
var mobileMenu = document.getElementById('mobileMenu');
if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', function () { mobileMenu.classList.toggle('open'); });
    mobileMenu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') mobileMenu.classList.remove('open');
    });
}

// Scroll reveal
(function () {
    var items = document.querySelectorAll('.reveal');
    if (items.length === 0) return;
    if (!('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('in'); });
        return;
    }
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
})();

// Static stats (no count-up animation)
document.querySelectorAll('[data-count]').forEach(function (el) {
    el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || '');
});

// Utterances theme sync
function updateUtterances() {
    var iframe = document.querySelector('iframe.utterances-frame');
    if (iframe) {
        var theme = light ? 'github-light' : 'github-dark';
        iframe.src = iframe.src.replace(/theme=[^&]*/, 'theme=' + theme);
    }
}
var mut = new MutationObserver(function () { updateUtterances(); });
mut.observe(document.body, { childList: true, subtree: true });
