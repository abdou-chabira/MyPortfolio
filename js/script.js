// =========================================================
//  Translations (EN default in HTML; DE swapped via JS)
//  Values may contain trusted inline HTML.
// =========================================================
const translations = {
    de: {
        // Nav
        'nav.about': 'Über mich',
        'nav.skills': 'Kenntnisse',
        'nav.experience': 'Erfahrung',
        'nav.projects': 'Projekte',
        'nav.education': 'Ausbildung',
        'nav.contact': 'Kontakt',

        // Hero
        'hero.badge': 'Offen für Vollzeitstellen in Deutschland',
        'hero.role': 'Python Backend Engineer, KI-Integrationen',
        'hero.desc': 'Ich entwickle APIs, Integrationen und Hintergrundverarbeitung mit Django, PostgreSQL, Celery und Redis und binde KI über die APIs von OpenAI und Anthropic Claude an.',
        'hero.cv': '⬇ Lebenslauf herunterladen',
        'hero.cvEn': 'Englisch',
        'hero.cvDe': 'Deutsch',
        'hero.contact': 'Kontakt aufnehmen',

        // About
        'about.eyebrow': 'Über mich',
        'about.title': 'Backend-Entwicklung mit praxisnahen KI-Integrationen',
        'about.p1': 'Python-Backend-Entwickler mit 6 Jahren Erfahrung in APIs, Integrationen und Hintergrundverarbeitung mit Django, PostgreSQL, Celery und Redis. Ich habe ein Finanzverwaltungssystem von Grund auf entwickelt, die Erstellung von Berichten beschleunigt und an stark genutzten API-Integrationen gearbeitet. Aktuell entwickle ich eine B2B-Plattform mit Zahlungsabwicklung und KI-gestütztem Onboarding über die Anthropic Claude API.',
        'about.p2': 'Ich teste meinen Code mit pytest, dokumentiere ihn und habe Dienste mit Docker und CI/CD auf AWS bereitgestellt und betrieben.',
        'about.p3': 'Ich lebe in Augsburg, habe eine gültige deutsche Arbeitserlaubnis (kein Visa-Sponsoring nötig), bin offen für Vollzeitstellen und umzugsbereit innerhalb Deutschlands.',
        'about.h1title': 'Backend & APIs',
        'about.h1desc': 'REST-APIs mit Django, Django REST Framework und Flask, mit PostgreSQL, MySQL und Redis.',
        'about.h2title': 'Integrationen',
        'about.h2desc': 'HubSpot, Zapier, Pipedrive, Zoom und Meta sowie OAuth2-Login und Webhooks.',
        'about.h3title': 'KI-Integrationen',
        'about.h3desc': 'APIs von OpenAI und Anthropic Claude, Prompt-Design, strukturierte Datenextraktion und Web Scraping mit Playwright.',
        'about.h4title': 'Hintergrundverarbeitung & Betrieb',
        'about.h4desc': 'Celery und Redis für lang laufende Aufgaben; Docker, CI/CD und AWS für Deployment und Betrieb.',

        // Skills
        'skills.eyebrow': 'Kenntnisse',
        'skills.title': 'Technischer Werkzeugkasten',
        'skills.lead': 'Die Sprachen, Frameworks und Plattformen, mit denen ich Backends und KI-Integrationen baue.',
        'skills.c1': '<span class="ic">🐍</span> Sprachen & Frameworks',
        'skills.cai': '<span class="ic">🤖</span> KI-Integrationen',
        'skills.c2': '<span class="ic">🗄️</span> Datenbanken',
        'skills.c3': '<span class="ic">☁️</span> Cloud & DevOps',
        'skills.c4': '<span class="ic">🔌</span> APIs & Integrationen',
        'skills.c5': '<span class="ic">🧪</span> Testing & QA',
        'skills.c6': '<span class="ic">🧭</span> Methoden',

        // Experience
        'exp.eyebrow': 'Erfahrung',
        'exp.title': 'Beruflicher Werdegang',
        'exp.lead': 'Erfahrung in internationalen SaaS-Startups und Unternehmen – remote und vor Ort.',

        'exp.j1.role': 'Softwareentwickler, KI & Python',
        'exp.j1.meta': '<span class="chip">📍 Deutschland</span><span class="chip">Jun 2026 – Heute</span>',
        'exp.j1.bullets': '<li>Entwicklung einer B2B-Publishing-Plattform mit Zahlungsabwicklung, Anbieterportalen und Hintergrundverarbeitung, mit Django, Celery und Redis.</li><li>Aufbau einer Onboarding-Pipeline, die aus der Website eines Unternehmens ein fertiges Profil samt Konto erstellt, mit Playwright und der Anthropic Claude API.</li><li>Entwurf der Prompts und strukturierten JSON-Ausgaben, einschließlich Validierung, Wiederholungsversuchen und Fehlerbehandlung.</li><li>Auslagerung lang laufender KI-Aufgaben in Celery-Tasks, damit Nutzer nicht darauf warten müssen.</li>',

        'exp.j2.role': 'Backend Engineer',
        'exp.j2.company': '· Nationale Rentenkasse',
        'exp.j2.meta': '<span class="chip">📍 Algerien</span><span class="chip">Aug 2023 – Apr 2026</span><span class="chip">Vollzeit</span>',
        'exp.j2.bullets': '<li>Entwicklung eines Finanzverwaltungssystems von Grund auf mit Django, PostgreSQL, Celery und Redis. Es ersetzt einen tabellenbasierten Prozess und bietet einen lückenlosen Audit-Trail.</li><li>Beschleunigung der Berichtserstellung durch Optimierung von PostgreSQL- und MySQL-Abfragen.</li><li>Automatisierung von Deployment, Benutzerverwaltung und Backups mit Python und Bash, wodurch manueller Aufwand reduziert wurde.</li><li>Erstellung von pytest-Testsuiten und technischer Dokumentation, die zum Standard in der Abteilung wurden.</li><li>Einrichtung von CI/CD-Workflows mit Git und Bash.</li>',

        'exp.j3.role': 'Backend Engineer',
        'exp.j3.meta': '<span class="chip">📍 San Jose, USA (Remote)</span><span class="chip">Dez 2020 – Aug 2023</span><span class="chip">Vollzeit</span>',
        'exp.j3.bullets': '<li>Entwicklung von REST-APIs für eine B2B-SaaS-Plattform mit Integrationen zu HubSpot, Zapier, Pipedrive, Zoom und Meta.</li><li>Verkürzung der API-Antwortzeiten bei stark genutzten Integrations-Endpunkten.</li><li>Aufbau von Echtzeit-Messaging-Diensten mit Redis-Queues und Docker.</li><li>Implementierung von Social Login mit Google, Apple und Facebook über OAuth2.</li><li>Deployment und Betrieb von Diensten auf AWS (EC2, RDS, S3) mit CloudWatch-Monitoring.</li>',
        'exp.j4.role': 'Python-Entwickler',
        'exp.j4.meta': '<span class="chip">📍 Algerien</span><span class="chip">Mär 2020 – Dez 2020</span>',
        'exp.j5.role': 'Dozent für Datenbanken',
        'exp.j5.meta': '<span class="chip">📍 Algerien</span><span class="chip">Sep 2019 – Mär 2020</span>',

        // Projects
        'proj.eyebrow': 'Projekte',
        'proj.title': 'Ausgewählte Arbeiten',
        'proj.lead': 'Projekte mit Django und Flask, Hintergrundverarbeitung und KI-Integrationen.',
        'proj.link': 'GitHub-Repository ↗',
        'proj.p1.tag': 'Vertriebsbriefings aus einer Unternehmens-URL',
        'proj.p1.desc': 'Ein Django-Backend für Unternehmensrecherche und Kontaktaufnahme:',
        'proj.p1.bullets': '<li>Erstellt aus der URL eines Unternehmens ein Vertriebsbriefing mit Wettbewerbern, einer Bewertung der Kaufbereitschaft und Entwürfen für die Kontaktaufnahme.</li><li>Wechselt zu einem zweiten KI-Anbieter, wenn der erste ausfällt. Automatisierte Tests laufen bei jedem Push.</li>',
        'proj.p4.tag': 'KI-Pipeline zur Audioverarbeitung — Transkription & Sentiment',
        'proj.p4.desc': 'Eine webhook-gesteuerte, asynchrone Audioverarbeitungs-Pipeline, die Anrufaufzeichnungen in Transkripte und Sentiment-Signale überführt:',
        'proj.p4.bullets': '<li>Verarbeitung von Anrufaufzeichnungen, ohne die Hauptanwendung zu blockieren – mit Python, Flask, Celery und AWS EC2/S3</li><li>Speech-to-Text-Transkription mit TensorFlow und anschließender Sentimentanalyse der Audiospuren von Anrufer und Angerufenem</li><li>Asynchrone Task-Verarbeitung mit Retries zur Bewältigung schwankender Audioverarbeitungslasten</li>',
        'proj.p2.tag': 'Asynchrone B2B-Datenanreicherungs-Plattform',
        'proj.p2.desc': 'Eine skalierbare, asynchrone Lead-Enrichment-Plattform mit Django und Celery, die reale SaaS-Enrichment-Workflows simuliert. Demonstriert verteilte Task-Verarbeitung, Idempotenz-Schutz, Rate-Limiting, Monitoring und produktionsreife Sicherheit.',
        'proj.p3.tag': 'Asynchrone SaaS-Integrationsplattform',
        'proj.p3.desc': 'Eine robuste, asynchrone Integrationsplattform mit Django und Celery, die OAuth-Verbindungen, Webhook-Verarbeitung und SaaS-API-Integrationen simuliert. Zeigt asynchrone Workflows, Idempotenz, Rate-Limiting, Monitoring und sicheres, produktionsreifes Deployment.',
        'proj.os.tag': 'Bei Django-Projekten eingereichte Fixes, derzeit im Review',
        'proj.os.bullets': '<li><strong>drf-spectacular</strong> (<a href="https://github.com/tfranzel/drf-spectacular/pull/1572" target="_blank" rel="noopener">Pull Request 1572</a>): entfernt eine überflüssige Regel aus generierter API-Dokumentation</li><li><strong>Open Zaak</strong> (<a href="https://github.com/open-zaak/open-zaak/pull/2692" target="_blank" rel="noopener">Pull Request 2692</a>): behebt einen Serverfehler beim Löschen eines verknüpften Dokuments</li><li><strong>ona-oidc</strong> (<a href="https://github.com/onaio/ona-oidc/pull/211" target="_blank" rel="noopener">Pull Request 211</a>): behebt einen Serverfehler im Login-Callback</li>',

        // Education
        'edu.eyebrow': 'Ausbildung & Sprachen',
        'edu.title': 'Hintergrund',
        'edu.d1.degree': 'M.Sc. Informatik',
        'edu.school': 'Universität Mohamed Khider, Biskra, Algerien',
        'edu.d1.desc': 'Masterarbeit: Entwurf und Entwicklung einer Verifikationsanwendung für rekonfigurierbare Systeme.',
        'edu.d2.degree': 'B.Sc. Informatik',
        'edu.d2.desc': 'Schwerpunkt: Fortgeschrittene Algorithmen, Datenstrukturen, Software-Engineering (Agile, Versionskontrolle, Systemtests).',
        'edu.l1.name': 'Arabisch',
        'edu.l1.level': 'Muttersprache',
        'edu.l2.name': 'Englisch',
        'edu.l2.level': 'Fließend (C1)',
        'edu.l3.name': 'Französisch',
        'edu.l3.level': 'Fortgeschritten (B2)',
        'edu.l4.name': 'Deutsch',
        'edu.l4.level': 'A2 · B1 in Vorbereitung',

        // Contact
        'contact.eyebrow': 'Kontakt',
        'contact.title': 'Lassen Sie uns etwas Zuverlässiges bauen',
        'contact.lead': 'Ich bin offen für Vollzeitstellen im Bereich Python-Backend und KI-Integration und umzugsbereit innerhalb Deutschlands. Ich habe eine gültige deutsche Arbeitserlaubnis und benötige kein Visa-Sponsoring. Melden Sie sich gerne.',
        'contact.email': 'E-Mail',

        // Footer
        'footer.text': '© 2026 Abderrahmane Chabira · Python Backend Engineer, KI-Integrationen · Augsburg, Deutschland',
    }
};

// Store original English HTML so we can switch back without reloading.
const originalEN = {};
document.querySelectorAll('[data-i18n]').forEach(el => {
    originalEN[el.getAttribute('data-i18n')] = el.innerHTML;
});

const langBtn = document.getElementById('toggleLang');

function applyLang(lang) {
    const dict = lang === 'de' ? translations.de : originalEN;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = lang === 'de' ? dict[key] : originalEN[key];
        if (val !== undefined) el.innerHTML = val;
    });
    document.documentElement.lang = lang;
    if (langBtn) langBtn.textContent = lang === 'de' ? '🌐 English' : '🌐 Deutsch';
    localStorage.setItem('lang', lang);
}

// Initial language: saved choice → browser language → English
const savedLang = localStorage.getItem('lang');
if (savedLang) {
    applyLang(savedLang);
} else if ((navigator.language || '').toLowerCase().startsWith('de')) {
    applyLang('de');
}

if (langBtn) {
    langBtn.addEventListener('click', () => {
        const next = document.documentElement.lang === 'de' ? 'en' : 'de';
        applyLang(next);
    });
}

// ===== Theme toggle (with persistence) =====
const toggleBtn = document.getElementById('toggleTheme');

function applyTheme(mode) {
    const dark = mode === 'dark';
    document.body.classList.toggle('dark-mode', dark);
    document.body.classList.toggle('light-mode', !dark);
    if (toggleBtn) toggleBtn.textContent = dark ? '☀️ Light' : '🌙 Dark';
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
}

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        const nowDark = !document.body.classList.contains('dark-mode');
        applyTheme(nowDark ? 'dark' : 'light');
        localStorage.setItem('theme', nowDark ? 'dark' : 'light');
    });
}

// ===== CV download language dropdown =====
const cvDropdown = document.getElementById('cvDropdown');
const cvToggle = document.getElementById('cvToggle');
if (cvDropdown && cvToggle) {
    const closeCv = () => {
        cvDropdown.classList.remove('open');
        cvToggle.setAttribute('aria-expanded', 'false');
    };
    cvToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = cvDropdown.classList.toggle('open');
        cvToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
        if (!cvDropdown.contains(e.target)) closeCv();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCv();
    });
    cvDropdown.querySelectorAll('.cv-menu a').forEach(a =>
        a.addEventListener('click', closeCv)
    );
}

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a =>
        a.addEventListener('click', () => navLinks.classList.remove('open'))
    );
}

// ===== Project card expand / collapse =====
document.querySelectorAll('.project-header').forEach(header => {
    header.addEventListener('click', () => {
        const card = header.closest('.project-card');
        card.classList.toggle('expanded');
        const btn = card.querySelector('.expand-btn');
        if (btn) btn.textContent = card.classList.contains('expanded') ? 'Details ▲' : 'Details ▼';
    });
});
