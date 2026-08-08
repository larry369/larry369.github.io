// Theme (default: light)
var light = localStorage.getItem('theme') !== 'dark';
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

// Typing effect
(function () {
    var el = document.querySelector('.type');
    if (!el) return;
    var words = el.getAttribute('data-words');
    if (!words) return;
    var list = JSON.parse(words);
    var word = 0, char = 0, deleting = false;
    var typing = function () {
        var current = list[word];
        var speed = deleting ? 34 : 78;
        if (!deleting) {
            char++;
            el.textContent = current.slice(0, char);
            if (char === current.length) {
                deleting = true;
                speed = 1600;
            }
        } else {
            char--;
            el.textContent = current.slice(0, char);
            if (char === 0) {
                deleting = false;
                word = (word + 1) % list.length;
                speed = 420;
            }
        }
        setTimeout(typing, speed);
    };
    typing();
})();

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

// Count-up numbers
(function () {
    var nums = document.querySelectorAll('[data-count]');
    if (nums.length === 0) return;
    var run = function (el) {
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var dur = 1400;
        var start = null;
        var step = function (ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            var val = Math.round(target * eased);
            el.textContent = val + suffix;
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target + suffix;
        };
        requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) {
        nums.forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); });
        return;
    }
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                run(entry.target);
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
})();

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
