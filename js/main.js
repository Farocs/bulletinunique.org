/* Bulletin Unique — scripts (vanilla JS, aucune dépendance) */
(function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
    var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

    /* ---------- En-tête réduit / bandeau de partage au défilement ---------- */
    var header = $('#site-header');
    var share = $('#share');
    var ticking = false;

    function onScroll() {
        var y = window.pageYOffset || document.documentElement.scrollTop;
        header.classList.toggle('is-scrolled', y >= 100);
        share.classList.toggle('is-hidden', y <= 644);
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(onScroll);
        }
    }, { passive: true });
    onScroll();

    /* ---------- Menu mobile ---------- */
    var toggle = $('.menu-toggle');
    var menu = $('#menu');

    function setMenu(open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menu.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
        setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) { setMenu(false); }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { setMenu(false); }
    });

    /* ---------- Section active dans le menu ---------- */
    var links = $$('.menu a');
    var targets = links.map(function (a) {
        return document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    });

    if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) { return; }
                links.forEach(function (a, i) {
                    if (targets[i] === entry.target) {
                        a.setAttribute('aria-current', 'true');
                    } else {
                        a.removeAttribute('aria-current');
                    }
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        targets.forEach(function (t) { if (t) { spy.observe(t); } });

        /* Hors des sections du menu (haut de page) : aucun lien actif */
        var hero = $('.hero');
        new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) {
                links.forEach(function (a) { a.removeAttribute('aria-current'); });
            }
        }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
    }

    /* ---------- Apparition au défilement ---------- */
    var reveals = $$('.reveal');

    if ('IntersectionObserver' in window && !reduceMotion) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });

        reveals.forEach(function (el) { io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('in'); });
    }

    /* ---------- Slogans du bandeau d'accueil ---------- */
    (function () {
        var slider = $('[data-slider]');
        var slides = $$('.slide', slider);
        var dots = $$('.dots button', slider);
        var current = 0;
        var timer = null;

        function show(i) {
            current = (i + slides.length) % slides.length;
            slides.forEach(function (s, n) { s.classList.toggle('is-active', n === current); });
            dots.forEach(function (d, n) {
                if (n === current) { d.setAttribute('aria-current', 'true'); } else { d.removeAttribute('aria-current'); }
            });
        }

        function start() {
            if (reduceMotion || timer) { return; }
            timer = window.setInterval(function () { show(current + 1); }, 6000);
        }

        function stop() {
            window.clearInterval(timer);
            timer = null;
        }

        dots.forEach(function (d, n) {
            d.addEventListener('click', function () { show(n); stop(); start(); });
        });

        slider.addEventListener('mouseenter', stop);
        slider.addEventListener('mouseleave', start);
        slider.addEventListener('focusin', stop);
        slider.addEventListener('focusout', start);
        start();
    })();

    /* ---------- Fenêtres de détail ---------- */
    var dialogs = $$('dialog.dialog');

    function openDialog(id, pushHash) {
        var dlg = document.getElementById(id);
        if (!dlg || dlg.tagName !== 'DIALOG') { return false; }
        if (!dlg.open) { dlg.showModal(); }
        if (pushHash && window.location.hash !== '#' + id) {
            history.pushState(null, '', '#' + id);
        }
        return true;
    }

    document.addEventListener('click', function (e) {
        var link = e.target.closest('a[data-dialog]');
        if (link) {
            e.preventDefault();
            openDialog(link.getAttribute('href').slice(1), true);
            return;
        }
        var closer = e.target.closest('[data-close]');
        if (closer) { closer.closest('dialog').close(); }
    });

    dialogs.forEach(function (dlg) {
        /* Clic sur le fond : fermeture */
        dlg.addEventListener('click', function (e) {
            if (e.target === dlg) { dlg.close(); }
        });
        dlg.addEventListener('close', function () {
            if (window.location.hash === '#' + dlg.id) {
                history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        });
    });

    function openFromHash() {
        var id = decodeURIComponent(window.location.hash.slice(1));
        dialogs.forEach(function (d) { if (d.open && d.id !== id) { d.close(); } });
        if (id) { openDialog(id, false); }
    }

    window.addEventListener('hashchange', openFromHash);
    openFromHash();

    /* ---------- Boutons de partage ---------- */
    $$('.share a.popup').forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            window.open(a.href, 'share', 'width=640,height=480,menubar=no,toolbar=no');
        });
    });

    var copyBtn = $('[data-copy]');
    if (copyBtn && navigator.clipboard) {
        copyBtn.hidden = false;
        copyBtn.addEventListener('click', function () {
            navigator.clipboard.writeText(copyBtn.getAttribute('data-copy')).then(function () {
                copyBtn.title = 'Lien copié !';
                copyBtn.querySelector('.sr-only').textContent = 'Lien copié !';
            });
        });
    }

    /* ---------- Formulaire de contact ---------- */
    var form = $('#contactForm');
    var feedback = $('#success');

    function fieldError(input, message) {
        var field = input.closest('.field');
        $('.field-error', field).textContent = message || '';
        if (message) {
            field.setAttribute('data-invalid', '');
            input.setAttribute('aria-invalid', 'true');
        } else {
            field.removeAttribute('data-invalid');
            input.removeAttribute('aria-invalid');
        }
    }

    function validate(input) {
        var value = input.value.trim();
        if (!value) {
            fieldError(input, input.getAttribute('data-message'));
            return false;
        }
        if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            fieldError(input, input.getAttribute('data-message-invalid'));
            return false;
        }
        fieldError(input, '');
        return true;
    }

    function notify(type, text) {
        feedback.innerHTML = '';
        var p = document.createElement('p');
        p.className = 'alert alert-' + type;
        p.textContent = text;
        feedback.appendChild(p);
    }

    var inputs = $$('input, textarea', form);

    inputs.forEach(function (input) {
        input.addEventListener('blur', function () { if (input.value) { validate(input); } });
        input.addEventListener('input', function () {
            if (input.closest('.field').hasAttribute('data-invalid')) { validate(input); }
        });
    });

    $('#name').addEventListener('focus', function () { feedback.innerHTML = ''; });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var valid = inputs.map(validate).every(Boolean);
        if (!valid) {
            inputs.filter(function (i) { return i.hasAttribute('aria-invalid'); })[0].focus();
            return;
        }

        var name = $('#name').value.trim();
        var firstName = name.indexOf(' ') >= 0 ? name.split(' ').slice(0, -1).join(' ') : name;
        var body = new URLSearchParams({
            name: name,
            phone: '',
            email: $('#email').value.trim(),
            message: $('#message').value.trim()
        });
        var button = $('button[type="submit"]', form);
        button.disabled = true;

        fetch('mail/contact_me.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: body,
            cache: 'no-store'
        }).then(function (res) {
            if (!res.ok) { throw new Error(res.status); }
            notify('ok', 'Votre message a bien été envoyé.');
        }).catch(function () {
            notify('ko', 'Désolé ' + firstName + ', le serveur de messagerie ne répond pas. Merci de réessayer plus tard.');
        }).then(function () {
            form.reset();
            button.disabled = false;
        });
    });
})();
