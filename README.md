# [Site sur le bulletin unique](http://www.bulletinunique.org)

Ce site permets de faire la promotion du projet bulletin unique.
L'objectif est d'informer les citoyens sur le projet.

## Technique

Site statique, sans étape de compilation ni dépendance : il suffit de servir le dossier.

* `index.html`, `licences.html` : les pages
* `css/style.css` : feuille de style unique (variables CSS, grid/flex)
* `js/main.js` : JavaScript sans bibliothèque (menu, fenêtres de détail `<dialog>`, formulaire…)
* `img/illustrations/` : illustrations vectorielles originales (SVG)
* `fonts/` : Big Shoulders Display, Source Serif 4 et IBM Plex Mono (SIL OFL), hébergées localement
* `mail/contact_me.php` : envoi du formulaire de contact

Pour tester en local : `python3 -m http.server` puis http://localhost:8000.

Les crédits et licences sont détaillés dans `licences.html`.
