// hispanidad-core.js - Núcleo compartido Portal LOMLOE Colegio La Hispanidad
(function(window) {
  "use strict";

  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyAFolcRjd3OxgvSYPvgpZD67lIxaIwRjK4",
    authDomain: "evaluador-eso-lomloe.firebaseapp.com",
    projectId: "evaluador-eso-lomloe",
    storageBucket: "evaluador-eso-lomloe.firebasestorage.app",
    messagingSenderId: "557691770692",
    appId: "1:557691770692:web:4ef51e8c851b039dca2911"
  };

  const ADMIN_EMAILS = [
    "manuel.pozo@colegiolahispanidad.es"
  ];

  const PERFIL_DOCENTE_KEY = "sesion_docente_perfil_v1";
  const PENDIENTES_STORAGE_KEY = "lomloe_pendientes_centro_v1";
  const ADMIN_TARGET_KEY = "lomloe_admin_target_email";
  const CLAUSTRO_CACHE_KEY = "lomloe_claustro_cache_v1";

  const NOMBRES_AREAS = {
    TYD: "Tecnología y Digitalización",
    DIG: "Digitalización (4º ESO)",
    CYR: "Computación y Robótica",
    EFI: "Educación Física",
    GEH: "Geografía e Historia",
    ECE: "Economía / Emprendimiento",
    IAE: "Iniciación Act. Emprendedora",
    ACC: "Cultura Clásica",
    VCE: "Valores Cívicos y Éticos",
    LCL: "Lengua Castellana y Literatura",
    OYD: "Oratoria y Debate",
    MAT: "Matemáticas",
    MAA: "Matemáticas A (4º ESO)",
    MAB: "Matemáticas B (4º ESO)",
    BYG: "Biología y Geología",
    FYQ: "Física y Química",
    ING: "Lengua Extranjera: Inglés",
    FRA2: "2ª Lengua Extranjera: Francés",
    EPV: "Ed. Plástica, Visual y Audiovisual",
    MUS: "Música",
    REL: "Religión Católica",
    ATEDU: "Atención Educativa"
  };

  const PROFESORADO_BASE = [
    {
      email: "manuel.pozo@colegiolahispanidad.es",
      legacyEmail: "mpozo@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Manuel Pozo Cano",
      etiqueta: "Manuel Pozo Cano (Tecnología / Digitalización)",
      icono: "🧑‍🏫",
      departamento: "Tecnología y Digitalización",
      areasBase: ["TYD", "DIG", "CYR"],
      tutoria: "4ºB",
      rolPT: false
    },
    {
      email: "leandro.flores@colegiolahispanidad.es",
      legacyEmail: "leandro_flores@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Leandro Joaquín Flores Pérez",
      etiqueta: "Leandro Joaquín Flores Pérez (Educación Física)",
      icono: "🏃",
      departamento: "Educación Física",
      areasBase: ["EFI"],
      tutoria: "1ºA",
      rolPT: false
    },
    {
      email: "carmen.gomez@colegiolahispanidad.es",
      legacyEmail: "carmen_gomez@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Mª del Carmen Gómez Rodríguez",
      etiqueta: "Mª del Carmen Gómez Rodríguez (Geo e Hist / Economía)",
      icono: "🌍",
      departamento: "Geografía e Historia / Economía",
      areasBase: ["GEH", "ECE", "IAE", "ACC", "VCE"],
      tutoria: "4ºA",
      rolPT: false
    },
    {
      email: "cristina.baez@colegiolahispanidad.es",
      legacyEmail: "cristina_baez@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Cristina Báez Garrido",
      etiqueta: "Cristina Báez Garrido (PT / Orientación y Apoyo)",
      icono: "🤝",
      departamento: "PT / Orientación y Apoyo",
      areasBase: ["LCL","MAT","MAA","MAB","BYG","FYQ","GEH","ING","FRA2","TYD","CYR","DIG","EFI","EPV","MUS","REL","VCE","OYD","IAE","ECE","ACC","ATEDU"],
      tutoria: null,
      rolPT: true
    },
    {
      email: "ramon.calles@colegiolahispanidad.es",
      legacyEmail: "ramon_calles@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Ramón Calles Rodríguez",
      etiqueta: "Ramón Calles Rodríguez (Matemáticas)",
      icono: "📐",
      departamento: "Matemáticas",
      areasBase: ["MAT", "MAA", "MAB"],
      tutoria: "2ºA",
      rolPT: false
    },
    {
      email: "ana.palma@colegiolahispanidad.es",
      legacyEmail: "ana_palma@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Ana Mª Palma Morgado",
      etiqueta: "Ana Mª Palma Morgado (Matemáticas)",
      icono: "📊",
      departamento: "Matemáticas",
      areasBase: ["MAT", "MAA", "MAB"],
      tutoria: "3ºB",
      rolPT: false
    },
    {
      email: "rocio.arias@colegiolahispanidad.es",
      legacyEmail: "rocio_arias@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Rocío Arias Márquez",
      etiqueta: "Rocío Arias Márquez (Lengua Castellana / Francés)",
      icono: "📚",
      departamento: "Lengua Castellana / Francés",
      areasBase: ["LCL", "OYD", "FRA2"],
      tutoria: "1ºB",
      rolPT: false
    },
    {
      email: "marta.garcia@colegiolahispanidad.es",
      legacyEmail: "marta_garcia@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Marta García Valle",
      etiqueta: "Marta García Valle (Lengua / Valores / Oratoria)",
      icono: "📖",
      departamento: "Lengua / Valores / Economía",
      areasBase: ["LCL", "OYD", "VCE", "IAE", "ECE"],
      tutoria: null,
      rolPT: false
    },
    {
      email: "isabel.riquelme@colegiolahispanidad.es",
      legacyEmail: "isabel_riquelme@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Isabel Riquelme Llompart",
      etiqueta: "Isabel Riquelme Llompart (Lengua / Atención Educativa)",
      icono: "✍️",
      departamento: "Lengua Castellana / At. Educativa",
      areasBase: ["LCL", "OYD", "ATEDU"],
      tutoria: "3ºA",
      rolPT: false
    },
    {
      email: "mariaeugenia.beltran@colegiolahispanidad.es",
      legacyEmail: "eugenia_beltran@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Mª Eugenia Beltrán Becerril",
      etiqueta: "Mª Eugenia Beltrán Becerril (Biología / FyQ / Lengua)",
      icono: "🧬",
      departamento: "Biología / FyQ / Lengua",
      areasBase: ["BYG", "FYQ", "LCL", "OYD"],
      tutoria: "2ºB",
      rolPT: false
    },
    {
      email: "pedro.oliveira@colegiolahispanidad.es",
      legacyEmail: "pedro_oliveira@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Pedro Oliveira Asensi",
      etiqueta: "Pedro Oliveira Asensi (Física y Química / Biología)",
      icono: "⚗️",
      departamento: "Biología y Geología / Física y Química",
      areasBase: ["BYG", "FYQ"],
      tutoria: null,
      rolPT: false
    },
    {
      email: "paco.marquez@colegiolahispanidad.es",
      legacyEmail: "francisco_marquez@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Francisco Márquez Arroyo",
      etiqueta: "Francisco Márquez Arroyo (Inglés / Atención Educativa)",
      icono: "🇬🇧",
      departamento: "Inglés / Atención Educativa",
      areasBase: ["ING", "ATEDU"],
      tutoria: null,
      rolPT: false
    },
    {
      email: "isabelmaria.manga@colegiolahispanidad.es",
      legacyEmail: "isabel_manga@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Isabel Mª Manga Gómez",
      etiqueta: "Isabel Mª Manga Gómez (Inglés 2º y 4º ESO)",
      icono: "🗣️",
      departamento: "Inglés",
      areasBase: ["ING"],
      tutoria: null,
      rolPT: false
    },
    {
      email: "lidia_calvo@colegiolahispanidad.es",
      legacyEmail: "lidia_calvo@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Lidia Calvo Lagares",
      etiqueta: "Lidia Calvo Lagares (Ed. Plástica, Visual y Audiovisual)",
      icono: "🎨",
      departamento: "Ed. Plástica, Visual y Audiovisual",
      areasBase: ["EPV"],
      tutoria: null,
      rolPT: false
    },
    {
      email: "lorena.quintero@colegiolahispanidad.es",
      legacyEmail: "lorena_quintero@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Lorena Quintero Domínguez",
      etiqueta: "Lorena Quintero Domínguez (Música 1º y 2º ESO)",
      icono: "🎵",
      departamento: "Música",
      areasBase: ["MUS"],
      tutoria: null,
      rolPT: false
    },
    {
      email: "anagarrido@colegiolahispanidad.es",
      legacyEmail: "ana_garrido@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Ana Garrido Fargas",
      etiqueta: "Ana Garrido Fargas (Religión 1º a 4º ESO)",
      icono: "🕊️",
      departamento: "Religión Católica",
      areasBase: ["REL"],
      tutoria: null,
      rolPT: false
    },
    {
      email: "chrary.dominguez@colegiolahispanidad.es",
      legacyEmail: "rosario_dominguez@colegiolahispanidad.es",
      sustitutoEmail: null,
      nombre: "Rosario del Pilar Domínguez Díaz",
      etiqueta: "Rosario del Pilar Domínguez Díaz (Geo e Hist / Cultura Clásica)",
      icono: "📜",
      departamento: "Geografía e Historia / Cultura Clásica",
      areasBase: ["GEH", "ACC", "VCE"],
      tutoria: null,
      rolPT: false
    }
  ];

  let _authReadyPromise = null;

  function asegurarAuthSDK() {
    if (window.firebase && typeof firebase.auth === "function") {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      const existing = document.querySelector('script[src*="firebase-auth-compat"]');
      if (existing) {
        existing.addEventListener("load", () => resolve());
        setTimeout(resolve, 1500);
        return;
      }
      const s = document.createElement("script");
      s.src = "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js";
      s.async = false;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  }

  function esperarSesionAuth(app) {
    if (_authReadyPromise) return _authReadyPromise;
    _authReadyPromise = asegurarAuthSDK().then(() => {
      if (!window.firebase || typeof firebase.auth !== "function") return null;
      const auth = firebase.auth(app);
      if (auth.currentUser) return auth.currentUser;
      return new Promise((resolve) => {
        let resuelto = false;
        const unsub = auth.onAuthStateChanged((user) => {
          if (!resuelto) {
            resuelto = true;
            try { unsub(); } catch (e) {}
            resolve(user);
          }
        });
        setTimeout(() => {
          if (!resuelto) {
            resuelto = true;
            try { unsub(); } catch (e) {}
            resolve(auth.currentUser || null);
          }
        }, 3500);
      });
    });
    return _authReadyPromise;
  }

  function envolverConEsperaAuth(target, getReady) {
    const metodosAsync = ["get", "set", "update", "delete", "add"];
    return new Proxy(target, {
      get(obj, prop) {
        const val = obj[prop];
        if (typeof val !== "function") return val;
        if (metodosAsync.includes(prop)) {
          return function(...args) {
            return getReady().then(() => val.apply(obj, args));
          };
        }
        if (prop === "onSnapshot") {
          return function(...args) {
            let unsubReal = null;
            let cancelado = false;
            getReady().then(() => {
              if (!cancelado) {
                unsubReal = val.apply(obj, args);
              }
            });
            return function() {
              cancelado = true;
              if (typeof unsubReal === "function") unsubReal();
            };
          };
        }
        return function(...args) {
          const res = val.apply(obj, args);
          if (res && typeof res === "object") {
            return envolverConEsperaAuth(res, getReady);
          }
          return res;
        };
      }
    });
  }

  // Inicializa Firebase una sola vez y espera automáticamente a Firebase Auth antes de consultar Firestore
  function initFirebase() {
    if (!window.firebase) {
      console.error("Firebase SDK no cargado antes de hispanidad-core.js");
      return { app: null, auth: null, db: null };
    }
    const app = firebase.apps && firebase.apps.length
      ? firebase.app()
      : firebase.initializeApp(FIREBASE_CONFIG);

    const readyFn = () => esperarSesionAuth(app);
    readyFn();

    const rawDb = firebase.firestore(app);
    const db = (typeof Proxy !== "undefined") ? envolverConEsperaAuth(rawDb, readyFn) : rawDb;
    const auth = (typeof firebase.auth === "function") ? firebase.auth(app) : null;

    return {
      app,
      auth,
      db,
      ready: readyFn
    };
  }

  // Carga el claustro dinámico desde Firestore (config_centro/claustro) y lo inicializa si aún no existe
  async function cargarClaustroDinamico(db) {
    let titulares = JSON.parse(JSON.stringify(PROFESORADO_BASE));
    let sustituciones = [];

    try {
      const cached = localStorage.getItem(CLAUSTRO_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed.titulares) && parsed.titulares.length) titulares = parsed.titulares;
        if (Array.isArray(parsed.sustituciones)) sustituciones = parsed.sustituciones;
      }
    } catch (e) {}

    if (db) {
      try {
        const docRef = db.collection("config_centro").doc("claustro");
        const snap = await docRef.get();
        if (snap.exists) {
          const data = snap.data() || {};
          if (Array.isArray(data.titulares) && data.titulares.length) {
            titulares = data.titulares;
          }
          if (Array.isArray(data.sustituciones)) {
            sustituciones = data.sustituciones;
          }
        } else {
          await docRef.set({
            titulares,
            sustituciones: [],
            actualizadoEn: new Date().toISOString()
          });
        }
        localStorage.setItem(CLAUSTRO_CACHE_KEY, JSON.stringify({ titulares, sustituciones }));
      } catch (e) {
        console.warn("Usando caché local del claustro:", e.message);
      }
    }

    return { titulares, sustituciones };
  }

  // Resuelve acceso de titular o de sustituto/cotitular (con soporte de múltiples plazas/asignaturas)
  function resolverAccesoDocente(emailGoogle, titulares, sustituciones) {
    const norm = (emailGoogle || "").toLowerCase().trim();
    if (!norm) return [];

    const accesos = [];

    const titular = (titulares || PROFESORADO_BASE).find(p => p.email.toLowerCase() === norm);
    if (titular) {
      accesos.push({
        idAcceso: "titular_" + titular.email.toLowerCase(),
        prof: Object.assign({}, titular),
        esSustituto: false,
        sustitucionInfo: null
      });
    }

    const subsActivas = (sustituciones || []).filter(
      s => s.activa !== false && (s.sustitutoEmail || "").toLowerCase().trim() === norm
    );

    subsActivas.forEach((sub, idx) => {
      const base = (titulares || PROFESORADO_BASE).find(
        p => p.email.toLowerCase() === (sub.titularEmail || "").toLowerCase().trim()
      );
      if (!base) return;

      const areasAsignadas = Array.isArray(sub.areasAsignadas) && sub.areasAsignadas.length
        ? sub.areasAsignadas
        : (base.areasBase || []);
      const asumeTutoria = Boolean(sub.asumeTutoria);
      const nombreSustituto = (sub.sustitutoNombre || "").trim() || norm.split("@")[0];

      const profVirtual = {
        email: norm,
        titularEmail: base.email,
        legacyEmail: base.legacyEmail || base.email,
        nombre: nombreSustituto,
        etiqueta: `${nombreSustituto} (Sustitución de ${base.nombre} · ${areasAsignadas.join(", ")})`,
        icono: "🔄",
        departamento: base.departamento,
        areasBase: areasAsignadas,
        tutoria: asumeTutoria ? base.tutoria : null,
        rolPT: Boolean(base.rolPT && sub.asumeRolPT)
      };

      accesos.push({
        idAcceso: sub.id || ("sub_" + idx + "_" + base.email),
        prof: profVirtual,
        esSustituto: true,
        sustitucionInfo: Object.assign({}, sub, { titularNombre: base.nombre })
      });
    });

    if (!accesos.length) {
      const legacySub = (titulares || PROFESORADO_BASE).find(
        p => p.sustitutoEmail && p.sustitutoEmail.toLowerCase().trim() === norm
      );
      if (legacySub) {
        accesos.push({
          idAcceso: "legacy_sub_" + legacySub.email,
          prof: Object.assign({}, legacySub, { email: norm }),
          esSustituto: true,
          sustitucionInfo: { titularNombre: legacySub.nombre, areasAsignadas: legacySub.areasBase }
        });
      }
    }

    return accesos;
  }

  // Guarda perfil activo en localStorage y actualiza enlaces ?docente= en la página actual
  function sincronizarSesionLocal(prof, googleEmail, esSustituto, sustitucionInfo) {
    const storageEmail = (prof.legacyEmail || prof.titularEmail || prof.email).toLowerCase().trim();
    const gEmail = (googleEmail || prof.email || "").toLowerCase().trim();

    localStorage.setItem("sesion_docente_activa", storageEmail);
    localStorage.setItem("sesion_docente_nombre", prof.nombre);
    localStorage.setItem("docente_email_lomloe", storageEmail);
    localStorage.setItem("teacherEmail", storageEmail);

    const payload = {
      email: storageEmail,
      googleEmail: gEmail,
      nombre: prof.nombre,
      etiqueta: prof.etiqueta,
      departamento: prof.departamento,
      areasBase: prof.areasBase || [],
      tutoria: prof.tutoria || null,
      rolPT: Boolean(prof.rolPT),
      esSustituto: Boolean(esSustituto),
      titularNombre: sustitucionInfo ? sustitucionInfo.titularNombre : null
    };
    localStorage.setItem(PERFIL_DOCENTE_KEY, JSON.stringify(payload));
    return { storageEmail, payload };
  }

  // Utilidad para los módulos hijos: recupera el perfil activo sin repetir código
  function getPerfilActivo() {
    const params = new URLSearchParams(window.location.search);
    const urlDocente = params.get("docente");
    let perfil = null;
    try {
      const raw = localStorage.getItem(PERFIL_DOCENTE_KEY);
      if (raw) perfil = JSON.parse(raw);
    } catch (e) {}

    const storageEmail = (
      urlDocente ||
      (perfil && perfil.email) ||
      localStorage.getItem("sesion_docente_activa") ||
      localStorage.getItem("docente_email_lomloe") ||
      ""
    ).toLowerCase().trim();

    return {
      storageEmail,
      perfil,
      areasBase: (perfil && Array.isArray(perfil.areasBase)) ? perfil.areasBase : [],
      tutoria: perfil ? perfil.tutoria : null,
      rolPT: perfil ? Boolean(perfil.rolPT) : false,
      esSustituto: perfil ? Boolean(perfil.esSustituto) : false
    };
  }

  // Helper unificado para módulos hijos: resuelve perfil de titular o sustituto/cotitular desde sesión o claustro
  function resolverPerfilModuloHijo(titulares, sustituciones) {
    const info = getPerfilActivo();
    const params = new URLSearchParams(window.location.search);
    const urlDocente = (params.get("docente") || "").toLowerCase().trim();
    const meta = info.perfil || {};
    const emailBusqueda = (urlDocente || meta.googleEmail || meta.email || info.storageEmail || "").toLowerCase().trim();

    if (meta && meta.esSustituto && (!urlDocente || urlDocente === (meta.email || "").toLowerCase() || urlDocente === (meta.googleEmail || "").toLowerCase())) {
      return {
        storageEmail: (meta.email || info.storageEmail || "").toLowerCase().trim(),
        googleEmail: (meta.googleEmail || meta.email || "").toLowerCase().trim(),
        nombre: meta.nombre || "Docente Sustituto/a",
        etiqueta: meta.etiqueta || meta.nombre || "Docente Sustituto/a",
        departamento: meta.departamento || "",
        areasBase: Array.isArray(meta.areasBase) ? meta.areasBase : [],
        tutoria: meta.tutoria || null,
        rolPT: Boolean(meta.rolPT),
        esSustituto: true,
        titularNombre: meta.titularNombre || null
      };
    }

    if (emailBusqueda && Array.isArray(titulares)) {
      const accesos = resolverAccesoDocente(emailBusqueda, titulares, sustituciones || []);
      if (accesos.length > 0) {
        const elegido = accesos[0];
        const p = elegido.prof;
        return {
          storageEmail: (p.legacyEmail || p.titularEmail || p.email).toLowerCase().trim(),
          googleEmail: emailBusqueda,
          nombre: p.nombre,
          etiqueta: p.etiqueta || p.nombre,
          departamento: p.departamento || "",
          areasBase: Array.isArray(p.areasBase) ? p.areasBase : [],
          tutoria: p.tutoria || null,
          rolPT: Boolean(p.rolPT),
          esSustituto: Boolean(elegido.esSustituto),
          titularNombre: elegido.sustitucionInfo ? elegido.sustitucionInfo.titularNombre : null
        };
      }
      const porLegacy = titulares.find(t => (t.legacyEmail || "").toLowerCase().trim() === emailBusqueda);
      if (porLegacy) {
        return {
          storageEmail: (porLegacy.legacyEmail || porLegacy.email).toLowerCase().trim(),
          googleEmail: porLegacy.email.toLowerCase().trim(),
          nombre: porLegacy.nombre,
          etiqueta: porLegacy.etiqueta || porLegacy.nombre,
          departamento: porLegacy.departamento || "",
          areasBase: Array.isArray(porLegacy.areasBase) ? porLegacy.areasBase : [],
          tutoria: porLegacy.tutoria || null,
          rolPT: Boolean(porLegacy.rolPT),
          esSustituto: false,
          titularNombre: null
        };
      }
    }

    if (meta && (meta.nombre || meta.email)) {
      return {
        storageEmail: (meta.email || info.storageEmail || "").toLowerCase().trim(),
        googleEmail: (meta.googleEmail || meta.email || "").toLowerCase().trim(),
        nombre: meta.nombre || "",
        etiqueta: meta.etiqueta || meta.nombre || "",
        departamento: meta.departamento || "",
        areasBase: Array.isArray(meta.areasBase) ? meta.areasBase : [],
        tutoria: meta.tutoria || null,
        rolPT: Boolean(meta.rolPT),
        esSustituto: Boolean(meta.esSustituto),
        titularNombre: meta.titularNombre || null
      };
    }
    return null;
  }

  // Protección automática contra cierres accidentales o sesión abierta en sala de profesores
  function activarSeguridadSesion(onTimeoutCallback, minutosInactividad = 60) {
    let timer = null;
    const ms = minutosInactividad * 60 * 1000;

    function reiniciarTimer() {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (typeof onTimeoutCallback === "function") onTimeoutCallback();
      }, ms);
    }

    ["click", "keydown", "mousemove", "touchstart"].forEach(ev => {
      window.addEventListener(ev, reiniciarTimer, { passive: true });
    });
    reiniciarTimer();
  }

  // Exportación completa de copia de seguridad en JSON
  async function exportarCopiaSeguridad(db, storageEmail) {
    const respaldo = {
      centro: "Colegio La Hispanidad",
      fechaExportacion: new Date().toISOString(),
      docenteStorageEmail: storageEmail,
      localStorage: {},
      firestore: {}
    };

    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      respaldo.localStorage[k] = localStorage.getItem(k);
    }

    if (db && storageEmail) {
      const colecciones = ["perfiles_docentes", "evaluaciones", "evaluacion_directa"];
      for (const col of colecciones) {
        try {
          const docSnap = await db.collection(col).doc(storageEmail).get();
          if (docSnap.exists) respaldo.firestore[col] = docSnap.data();
        } catch (e) {}
      }
      try {
        const pendSnap = await db.collection("pendientes_centro").doc("estado_general").get();
        if (pendSnap.exists) respaldo.firestore.pendientes_centro = pendSnap.data();
      } catch (e) {}
    }

    const blob = new Blob([JSON.stringify(respaldo, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const fechaCorta = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `backup_lomloe_${storageEmail.split("@")[0]}_${fechaCorta}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  window.HispanidadCore = {
    FIREBASE_CONFIG,
    ADMIN_EMAILS,
    PERFIL_DOCENTE_KEY,
    PENDIENTES_STORAGE_KEY,
    ADMIN_TARGET_KEY,
    CLAUSTRO_CACHE_KEY,
    NOMBRES_AREAS,
    PROFESORADO_BASE,
    initFirebase,
    esperarSesionAuth,
    cargarClaustroDinamico,
    resolverAccesoDocente,
    sincronizarSesionLocal,
    getPerfilActivo,
    resolverPerfilModuloHijo,
    activarSeguridadSesion,
    exportarCopiaSeguridad
  };
})(window);
