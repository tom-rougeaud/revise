/*
  Projet : Réviser (service worker, mode hors ligne)  ·  Version : 1.2.0  ·  Date : 01/12/2026
  Auteur : Tom Rougeaud  ·  Licence : CC BY-NC 4.0
  Réalisé avec l’aide de l’IA : Claude Sonnet 5.5 (Anthropic)
*/
"use strict";

/* ===== SECTION : Constantes ===== */
/* Nom du cache : à changer à chaque mise à jour, sinon les anciens fichiers restent servis */
const NOM_CACHE = "revise-v1.2.0";
/* Fichiers gardés pour le mode hors ligne (chemins relatifs : l’appli vit dans un sous-dossier GitHub Pages) */
const FICHIERS = [
  "index.html",
  "./",
  "3pm/diviseurs/index.html",
  "3pm/diviseurs/",
  "3pm/diviseurs/fiche/index.html",
  "3pm/diviseurs/fiche/",
  "3pm/diviseurs/qcm/index.html",
  "3pm/diviseurs/qcm/",
  "3pm/diviseurs/cours/index.html",
  "3pm/diviseurs/cours/",
  "3pm/diviseurs/methodes/index.html",
  "3pm/diviseurs/methodes/",
  "3pm/diviseurs/exemples/index.html",
  "3pm/diviseurs/exemples/",
  "3pm/diviseurs/glossaire/index.html",
  "3pm/diviseurs/glossaire/",
  "3pm/diviseurs/cartes/index.html",
  "3pm/diviseurs/cartes/",
  "3pm/diviseurs/automatismes/index.html",
  "3pm/diviseurs/automatismes/",
  "3pm/diviseurs/types/index.html",
  "3pm/diviseurs/types/",
  "polices/NunitoSans-400.woff2",
  "polices/NunitoSans-400i.woff2",
  "polices/NunitoSans-600.woff2",
  "polices/NunitoSans-700.woff2",
  "polices/NunitoSans-800.woff2",
  "polices/Outfit-800.woff2",
  "katex/katex.min.js",
  "katex/katex.min.css",
  "katex/LICENSE",
  "katex/fonts/KaTeX_AMS-Regular.woff2",
  "katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "katex/fonts/KaTeX_Main-Bold.woff2",
  "katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "katex/fonts/KaTeX_Main-Italic.woff2",
  "katex/fonts/KaTeX_Main-Regular.woff2",
  "katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "katex/fonts/KaTeX_Math-Italic.woff2",
  "katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "katex/fonts/KaTeX_Script-Regular.woff2",
  "katex/fonts/KaTeX_Size1-Regular.woff2",
  "katex/fonts/KaTeX_Size2-Regular.woff2",
  "katex/fonts/KaTeX_Size3-Regular.woff2",
  "katex/fonts/KaTeX_Size4-Regular.woff2",
  "katex/fonts/KaTeX_Typewriter-Regular.woff2",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "manifest.webmanifest"
];

/* ===== SECTION : Installation : on remplit le cache ===== */
self.addEventListener("install", e => {
  e.waitUntil(caches.open(NOM_CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

/* ===== SECTION : Activation : on supprime les anciens caches ===== */
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(noms => Promise.all(noms.filter(n => n !== NOM_CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

/* ===== SECTION : Requêtes : le réseau d’abord (version à jour), le cache en secours ===== */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== self.location.origin) return; /* jamais de service extérieur */
  e.respondWith(
    fetch(e.request).then(rep => {
      const copie = rep.clone();
      caches.open(NOM_CACHE).then(c => c.put(e.request, copie)).catch(() => { /* cache plein : on ignore */ });
      return rep;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
