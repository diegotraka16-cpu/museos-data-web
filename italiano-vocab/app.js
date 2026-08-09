"use strict";

/* =========================================================================
   VOCABULARIO — base de datos
   ---------------------------------------------------------------------
   Cada palabra: { it, es, category, falseFriend?, hint? }
   category: "gramatica" | "verbo" | "sustantivo" | "adjetivo" | "adverbio" | "preposicion"

   Para añadir palabras nuevas, simplemente agrega objetos a este array.
   Para marcar una palabra como falso amigo, añade:
     falseFriend: true, hint: "explicación en español"
   ========================================================================= */

const vocabulario = [
  // Gramática (artículos, pronombres, preposiciones, conjunciones)
  { it: "di", es: "de", category: "gramatica" },
  { it: "che", es: "que", category: "gramatica" },
  { it: "e", es: "y", category: "gramatica" },
  { it: "la", es: "la", category: "gramatica" },
  { it: "il", es: "el", category: "gramatica" },
  { it: "un", es: "un", category: "gramatica" },
  { it: "a", es: "a", category: "gramatica" },
  { it: "per", es: "para / por", category: "gramatica" },
  { it: "in", es: "en", category: "gramatica" },
  { it: "non", es: "no", category: "gramatica" },
  { it: "è", es: "es", category: "gramatica" },
  { it: "una", es: "una", category: "gramatica" },
  { it: "si", es: "sí / se", category: "gramatica" },
  { it: "con", es: "con", category: "gramatica" },
  { it: "mi", es: "me / mi", category: "gramatica" },
  { it: "ma", es: "pero", category: "gramatica" },
  { it: "come", es: "como", category: "gramatica" },
  { it: "su", es: "sobre", category: "gramatica" },
  { it: "lo", es: "lo", category: "gramatica" },
  { it: "tutto", es: "todo", category: "gramatica" },
  { it: "anche", es: "también", category: "gramatica" },
  { it: "le", es: "las / le", category: "gramatica" },
  { it: "da", es: "de / desde", category: "gramatica" },
  { it: "questo", es: "este", category: "gramatica" },
  { it: "ci", es: "nos / ahí", category: "gramatica" },
  { it: "i", es: "los", category: "gramatica" },
  { it: "molto", es: "mucho", category: "gramatica" },
  { it: "te", es: "te", category: "gramatica" },
  { it: "quando", es: "cuando", category: "gramatica" },
  { it: "perché", es: "porque", category: "gramatica" },
  { it: "sì", es: "sí", category: "gramatica" },
  { it: "no", es: "no", category: "gramatica" },
  { it: "loro", es: "ellos / ellas", category: "gramatica" },
  { it: "lui", es: "él", category: "gramatica" },
  { it: "lei", es: "ella", category: "gramatica" },
  { it: "noi", es: "nosotros", category: "gramatica" },
  { it: "voi", es: "vosotros", category: "gramatica" },
  { it: "tu", es: "tú", category: "gramatica" },
  { it: "io", es: "yo", category: "gramatica" },
  { it: "dove", es: "dónde", category: "gramatica" },
  { it: "quello", es: "ese / aquello", category: "gramatica" },
  { it: "niente", es: "nada", category: "gramatica" },
  { it: "qualche", es: "algún / alguna", category: "gramatica" },
  { it: "nessuno", es: "ninguno / nadie", category: "gramatica" },
  { it: "qualcuno", es: "alguien", category: "gramatica" },
  { it: "ogni", es: "cada", category: "gramatica" },
  { it: "altro", es: "otro", category: "gramatica" },
  { it: "senza", es: "sin", category: "gramatica" },
  { it: "tra", es: "entre", category: "gramatica" },
  { it: "fra", es: "entre", category: "gramatica" },

  // Verbos
  { it: "essere", es: "ser / estar", category: "verbo" },
  { it: "avere", es: "tener / haber", category: "verbo" },
  { it: "fare", es: "hacer", category: "verbo" },
  { it: "dire", es: "decir", category: "verbo" },
  { it: "andare", es: "ir", category: "verbo", falseFriend: true,
    hint: "No significa específicamente 'andar' (caminar), sino 'ir' en general. 'Caminar' se dice 'camminare'." },
  { it: "vedere", es: "ver", category: "verbo" },
  { it: "sapere", es: "saber", category: "verbo" },
  { it: "potere", es: "poder", category: "verbo" },
  { it: "volere", es: "querer", category: "verbo" },
  { it: "dovere", es: "deber", category: "verbo" },
  { it: "dare", es: "dar", category: "verbo" },
  { it: "stare", es: "estar", category: "verbo" },
  { it: "venire", es: "venir", category: "verbo" },
  { it: "prendere", es: "tomar / coger", category: "verbo", falseFriend: true,
    hint: "No significa 'prender' (encender fuego), sino 'tomar' o 'coger'. 'Encender' se dice 'accendere'." },
  { it: "parlare", es: "hablar", category: "verbo" },
  { it: "credere", es: "creer", category: "verbo" },
  { it: "sembrare", es: "parecer", category: "verbo", falseFriend: true,
    hint: "No significa 'sembrar' (plantar semillas), sino 'parecer'. 'Sembrar' se dice 'seminare'." },
  { it: "trovare", es: "encontrar", category: "verbo" },
  { it: "lasciare", es: "dejar", category: "verbo" },
  { it: "pensare", es: "pensar", category: "verbo" },
  { it: "capire", es: "entender", category: "verbo" },
  { it: "sentire", es: "sentir / oír", category: "verbo" },
  { it: "guardare", es: "mirar", category: "verbo", falseFriend: true,
    hint: "No significa 'guardar' (conservar/almacenar), sino 'mirar'. 'Guardar' se dice 'conservare' o 'tenere'." },
  { it: "chiamare", es: "llamar", category: "verbo" },
  { it: "ho", es: "tengo / he", category: "verbo" },
  { it: "sono", es: "soy / son", category: "verbo" },
  { it: "era", es: "era", category: "verbo" },

  // Sustantivos
  { it: "cosa", es: "cosa", category: "sustantivo" },
  { it: "giorno", es: "día", category: "sustantivo" },
  { it: "notte", es: "noche", category: "sustantivo" },
  { it: "tempo", es: "tiempo", category: "sustantivo" },
  { it: "anno", es: "año", category: "sustantivo" },
  { it: "vita", es: "vida", category: "sustantivo" },
  { it: "casa", es: "casa", category: "sustantivo" },
  { it: "mondo", es: "mundo", category: "sustantivo" },
  { it: "persona", es: "persona", category: "sustantivo" },
  { it: "uomo", es: "hombre", category: "sustantivo" },
  { it: "donna", es: "mujer", category: "sustantivo" },
  { it: "bambino", es: "niño", category: "sustantivo" },
  { it: "amico", es: "amigo", category: "sustantivo" },
  { it: "lavoro", es: "trabajo", category: "sustantivo" },
  { it: "modo", es: "modo", category: "sustantivo" },
  { it: "parte", es: "parte", category: "sustantivo" },
  { it: "mano", es: "mano", category: "sustantivo" },
  { it: "occhio", es: "ojo", category: "sustantivo" },
  { it: "testa", es: "cabeza", category: "sustantivo" },
  { it: "parola", es: "palabra", category: "sustantivo" },
  { it: "numero", es: "número", category: "sustantivo" },
  { it: "punto", es: "punto", category: "sustantivo" },
  { it: "mese", es: "mes", category: "sustantivo" },
  { it: "settimana", es: "semana", category: "sustantivo" },
  { it: "volta", es: "vez", category: "sustantivo", falseFriend: true,
    hint: "No significa 'vuelta' (giro/regreso), sino 'vez' (ocasión). 'Vuelta' se dice 'giro' o 'ritorno'." },

  // Adjetivos
  { it: "piccolo", es: "pequeño", category: "adjetivo" },
  { it: "grande", es: "grande", category: "adjetivo" },
  { it: "nuovo", es: "nuevo", category: "adjetivo" },
  { it: "vecchio", es: "viejo", category: "adjetivo" },
  { it: "bello", es: "bonito / hermoso", category: "adjetivo" },
  { it: "brutto", es: "feo", category: "adjetivo", falseFriend: true,
    hint: "No significa 'bruto' (tosco/estúpido), sino 'feo'. 'Bruto' se dice 'rozzo' o 'stupido'." },
  { it: "buono", es: "bueno", category: "adjetivo" },
  { it: "cattivo", es: "malo", category: "adjetivo", falseFriend: true,
    hint: "No significa 'cautivo' (prisionero), sino 'malo'. 'Cautivo' se dice 'prigioniero'." },
  { it: "giusto", es: "justo / correcto", category: "adjetivo" },
  { it: "vero", es: "verdadero", category: "adjetivo" },
  { it: "falso", es: "falso", category: "adjetivo" },
  { it: "facile", es: "fácil", category: "adjetivo" },
  { it: "difficile", es: "difícil", category: "adjetivo" },
  { it: "certo", es: "cierto", category: "adjetivo" },
  { it: "diverso", es: "diferente", category: "adjetivo" },
  { it: "stesso", es: "mismo", category: "adjetivo" },
  { it: "solo", es: "solo", category: "adjetivo" },

  // Adverbios
  { it: "bene", es: "bien", category: "adverbio" },
  { it: "sempre", es: "siempre", category: "adverbio" },
  { it: "adesso", es: "ahora", category: "adverbio" },
  { it: "ora", es: "ahora", category: "adverbio" },
  { it: "tanto", es: "tanto", category: "adverbio" },
  { it: "poco", es: "poco", category: "adverbio" },
  { it: "troppo", es: "demasiado", category: "adverbio" },
  { it: "meglio", es: "mejor", category: "adverbio" },
  { it: "peggio", es: "peor", category: "adverbio" },
  { it: "più", es: "más", category: "adverbio" },
  { it: "meno", es: "menos", category: "adverbio" },
  { it: "insieme", es: "juntos", category: "adverbio" },
  { it: "subito", es: "enseguida", category: "adverbio", falseFriend: true,
    hint: "No significa 'súbito' (repentino), sino 'enseguida / inmediatamente'." },
  { it: "presto", es: "pronto", category: "adverbio" },
  { it: "tardi", es: "tarde", category: "adverbio" },
  { it: "oggi", es: "hoy", category: "adverbio" },
  { it: "ieri", es: "ayer", category: "adverbio" },
  { it: "domani", es: "mañana", category: "adverbio" },
  { it: "qui", es: "aquí", category: "adverbio" },
  { it: "qua", es: "aquí", category: "adverbio" },
  { it: "lì", es: "allí", category: "adverbio" },
  { it: "là", es: "allá", category: "adverbio" },

  // Preposiciones / adverbios de lugar
  { it: "sopra", es: "encima / arriba", category: "preposicion" },
  { it: "sotto", es: "debajo", category: "preposicion" },
  { it: "dentro", es: "dentro", category: "preposicion" },
  { it: "fuori", es: "fuera", category: "preposicion" },
  { it: "davanti", es: "delante", category: "preposicion" },
  { it: "dietro", es: "detrás", category: "preposicion" },
  { it: "vicino", es: "cerca", category: "preposicion" },
  { it: "lontano", es: "lejos", category: "preposicion" },
];

/* =========================================================================
   FRASES — modo "completar frase" (fase 2)
   ---------------------------------------------------------------------
   Set curado de frases para un subconjunto de palabras (no las 150,
   porque no todas encajan de forma natural en una frase corta).
   "it" debe coincidir exactamente con el campo "it" de una palabra
   en `vocabulario`. Para añadir más, solo agrega objetos aquí.
   ========================================================================= */

const frases = [
  { it: "ho", template: "Io ___ un cane.", hint: "(tengo)" },
  { it: "sono", template: "Io ___ stanco.", hint: "(soy / estoy)" },
  { it: "è", template: "Lei ___ molto gentile.", hint: "(es)" },
  { it: "non", template: "Io ___ capisco.", hint: "(no)" },
  { it: "molto", template: "Ti amo ___.", hint: "(mucho)" },
  { it: "sempre", template: "Lui arriva ___ tardi.", hint: "(siempre)" },
  { it: "oggi", template: "___ è lunedì.", hint: "(hoy)" },
  { it: "domani", template: "Ci vediamo ___.", hint: "(mañana)" },
  { it: "ieri", template: "___ ho lavorato molto.", hint: "(ayer)" },
  { it: "qui", template: "Vieni ___, per favore.", hint: "(aquí)" },
  { it: "bene", template: "Sto molto ___.", hint: "(bien)" },
  { it: "grande", template: "Questa casa è molto ___.", hint: "(grande)" },
  { it: "piccolo", template: "Il bambino è ___.", hint: "(pequeño)" },
  { it: "buono", template: "Questo caffè è ___.", hint: "(bueno)" },
  { it: "vero", template: "Non è ___.", hint: "(verdadero)" },
  { it: "andare", template: "Devo ___ a casa.", hint: "(ir)" },
  { it: "fare", template: "Cosa vuoi ___?", hint: "(hacer)" },
  { it: "venire", template: "Posso ___ con te?", hint: "(venir)" },
  { it: "sapere", template: "Non lo posso ___.", hint: "(saber)" },
  { it: "vedere", template: "Voglio ___ un film.", hint: "(ver)" },
];

/* =========================================================================
   CONFIGURACIÓN Y CONSTANTES
   ========================================================================= */

const STORAGE_KEY = "italianoVocabApp_v1";

// Intervalos (en días) antes de volver a mostrar una palabra según su caja Leitner.
// Índice 0 = caja 1 (falla / nueva) ... índice 4 = caja 5 (dominada).
const BOX_INTERVALS_DAYS = [0, 1, 2, 4, 7];
const MAX_BOX = 5;
const MASTER_BOX = 4; // a partir de esta caja se considera "dominada" para el % de progreso

const BLOCK_ORDER = ["gramatica", "verbo", "sustantivo", "adjetivo", "adverbio", "preposicion"];
const BLOCK_LABELS = {
  gramatica: "Gramática",
  verbo: "Verbos",
  sustantivo: "Sustantivos",
  adjetivo: "Adjetivos",
  adverbio: "Adverbios",
  preposicion: "Preposiciones",
};

const UNLOCK_THRESHOLD = 0.8; // 80% dominado desbloquea el siguiente bloque
const SESSION_SIZE = 10;

const MODE_LABELS = {
  "it-es": "Italiano → Español",
  "es-it": "Español → Italiano",
  falsos: "Falsos amigos",
  frase: "Completar frase",
};

/* =========================================================================
   PERSISTENCIA (localStorage)
   ========================================================================= */

function wordKey(word) {
  return word.category + "::" + word.it;
}

function findWordByKey(key) {
  const sep = key.indexOf("::");
  const category = key.slice(0, sep);
  const it = key.slice(sep + 2);
  return vocabulario.find((w) => w.category === category && w.it === it);
}

function createDefaultState() {
  const progress = {};
  vocabulario.forEach((w) => {
    progress[wordKey(w)] = { box: 1, nextReview: 0, correct: 0, incorrect: 0 };
  });
  const blocks = {};
  BLOCK_ORDER.forEach((id, i) => {
    blocks[id] = { unlocked: i === 0, completed: false };
  });
  return {
    progress,
    blocks,
    stats: {
      currentStreak: 0,
      bestStreak: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      sessions: [], // { date, mode, blockId, correct, total }
    },
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.warn("Estado guardado corrupto, se reinicia.", e);
    }
  }
  return createDefaultState();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Si se añaden palabras/bloques nuevos al array `vocabulario` después de que
// el usuario ya tenía progreso guardado, esto rellena las entradas faltantes.
function ensureProgressEntries() {
  vocabulario.forEach((w) => {
    const key = wordKey(w);
    if (!state.progress[key]) {
      state.progress[key] = { box: 1, nextReview: 0, correct: 0, incorrect: 0 };
    }
  });
  BLOCK_ORDER.forEach((id, i) => {
    if (!state.blocks[id]) {
      state.blocks[id] = { unlocked: i === 0, completed: false };
    }
  });
}

let state = loadState();
ensureProgressEntries();

/* =========================================================================
   LÓGICA LEITNER Y BLOQUES
   ========================================================================= */

function categoryWords(cat) {
  return vocabulario.filter((w) => w.category === cat);
}

function isDue(prog) {
  return prog.nextReview <= Date.now();
}

function blockMastery(blockId) {
  const words = categoryWords(blockId);
  if (words.length === 0) return 0;
  const mastered = words.filter((w) => state.progress[wordKey(w)].box >= MASTER_BOX).length;
  return mastered / words.length;
}

// Recalcula qué bloques están desbloqueados/completados según el dominio actual.
// El desbloqueo es permanente: un bloque nunca se vuelve a bloquear.
function updateBlockStatuses() {
  BLOCK_ORDER.forEach((id, i) => {
    const mastery = blockMastery(id);
    const block = state.blocks[id];
    if (i === 0) block.unlocked = true;
    block.completed = mastery >= UNLOCK_THRESHOLD;
    if (block.completed && BLOCK_ORDER[i + 1]) {
      state.blocks[BLOCK_ORDER[i + 1]].unlocked = true;
    }
  });
}

function updateProgress(word, correct) {
  const key = wordKey(word);
  const prog = state.progress[key];
  if (correct) {
    prog.box = Math.min(MAX_BOX, prog.box + 1);
    prog.correct++;
    state.stats.currentStreak++;
    state.stats.bestStreak = Math.max(state.stats.bestStreak, state.stats.currentStreak);
  } else {
    prog.box = 1;
    prog.incorrect++;
    state.stats.currentStreak = 0;
  }
  const days = BOX_INTERVALS_DAYS[prog.box - 1];
  prog.nextReview = Date.now() + days * 24 * 60 * 60 * 1000;
  state.stats.totalAnswered++;
  if (correct) state.stats.totalCorrect++;
}

/* =========================================================================
   UTILIDADES
   ========================================================================= */

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalizeText(s) {
  return s.trim().toLowerCase();
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" }) +
    " " + d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
}

/* =========================================================================
   ESTADO DE LA APP (UI)
   ========================================================================= */

let selectedMode = "it-es";
let selectedBlockId = null;
let session = null; // { mode, blockId, allBlocks, words, index, correctCount, results }

/* =========================================================================
   SELECCIÓN DE PALABRAS PARA UNA SESIÓN
   ========================================================================= */

function poolForSession(mode, blockId, allBlocks) {
  if (mode === "falsos") {
    return vocabulario.filter((w) => w.falseFriend);
  }
  if (mode === "frase") {
    return frases.map((f) => vocabulario.find((w) => w.it === f.it)).filter(Boolean);
  }
  if (allBlocks) {
    const unlockedCats = BLOCK_ORDER.filter((id) => state.blocks[id].unlocked);
    return vocabulario.filter((w) => unlockedCats.includes(w.category));
  }
  return categoryWords(blockId);
}

// Prioriza palabras "vencidas" (due) en cajas más bajas; completa con las
// demás palabras del pool ordenadas también por caja si no hay suficientes.
function pickSessionWords(pool, size) {
  const withProg = pool.map((w) => ({ w, prog: state.progress[wordKey(w)] }));
  const due = withProg.filter((x) => isDue(x.prog));
  const notDue = withProg.filter((x) => !isDue(x.prog));
  due.sort((a, b) => a.prog.box - b.prog.box || a.prog.nextReview - b.prog.nextReview);
  notDue.sort((a, b) => a.prog.box - b.prog.box);
  let chosen = due.slice(0, size);
  if (chosen.length < size) {
    chosen = chosen.concat(notDue.slice(0, size - chosen.length));
  }
  return shuffle(chosen.map((x) => x.w));
}

function buildOptions(correctWord) {
  const sameCat = vocabulario.filter((w) => w.category === correctWord.category && w.it !== correctWord.it);
  let distractors = shuffle(sameCat).slice(0, 3);
  if (distractors.length < 3) {
    const others = shuffle(vocabulario.filter((w) => w.it !== correctWord.it && !distractors.includes(w)));
    distractors = distractors.concat(others.slice(0, 3 - distractors.length));
  }
  return shuffle([correctWord, ...distractors]);
}

function buildQuestion(word, mode) {
  if (mode === "it-es" || mode === "falsos") {
    const options = buildOptions(word).map((o) => ({ label: o.es, correct: o.it === word.it }));
    return { type: "choice", prompt: word.it, options, word };
  }
  if (mode === "es-it") {
    return { type: "text", prompt: word.es, word };
  }
  if (mode === "frase") {
    const f = frases.find((fr) => fr.it === word.it);
    return { type: "text", prompt: f.template, sub: f.hint, word, isFrase: true };
  }
}

/* =========================================================================
   NAVEGACIÓN ENTRE PANTALLAS
   ========================================================================= */

function showScreen(name) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.add("hidden"));
  document.getElementById("screen-" + name).classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.screen === name);
  });
}

/* =========================================================================
   RENDER: PANTALLA DE INICIO
   ========================================================================= */

function renderHome() {
  // modo seleccionado
  document.querySelectorAll(".mode-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.mode === selectedMode);
  });

  const needsBlock = selectedMode === "it-es" || selectedMode === "es-it";
  document.getElementById("block-panel").classList.toggle("hidden", !needsBlock);

  // grid de bloques
  const allBlocksChecked = document.getElementById("toggle-all-blocks").checked;
  const grid = document.getElementById("block-grid");
  grid.innerHTML = "";

  if (!selectedBlockId || !state.blocks[selectedBlockId] || !state.blocks[selectedBlockId].unlocked) {
    selectedBlockId = BLOCK_ORDER.find((id) => state.blocks[id].unlocked) || BLOCK_ORDER[0];
  }

  BLOCK_ORDER.forEach((id) => {
    const block = state.blocks[id];
    const mastery = Math.round(blockMastery(id) * 100);
    const words = categoryWords(id);

    const card = document.createElement("div");
    card.className = "block-card";
    if (!block.unlocked) card.classList.add("locked");
    if (block.completed) card.classList.add("completed");
    if (id === selectedBlockId && !allBlocksChecked) card.classList.add("selected");

    let statusIcon = "🔓";
    if (!block.unlocked) statusIcon = "🔒";
    else if (block.completed) statusIcon = "✅";

    card.innerHTML = `
      <div class="block-card-head"><span>${BLOCK_LABELS[id]}</span><span>${statusIcon}</span></div>
      <div class="block-card-bar"><div class="block-card-bar-fill" style="width:${mastery}%"></div></div>
      <div class="block-card-meta">${mastery}% dominado · ${words.length} palabras</div>
    `;

    if (block.unlocked) {
      card.addEventListener("click", () => {
        selectedBlockId = id;
        document.getElementById("toggle-all-blocks").checked = false;
        renderHome();
      });
    }
    grid.appendChild(card);
  });
}

function currentSelection() {
  const allBlocks = document.getElementById("toggle-all-blocks").checked;
  return { mode: selectedMode, blockId: selectedBlockId, allBlocks };
}

/* =========================================================================
   SESIÓN DE PRÁCTICA
   ========================================================================= */

function startSession(mode, blockId, allBlocks) {
  const pool = poolForSession(mode, blockId, allBlocks);
  const warning = document.getElementById("start-warning");

  if (pool.length === 0) {
    warning.textContent = "No hay palabras disponibles para esta selección todavía.";
    warning.classList.remove("hidden");
    return;
  }
  warning.classList.add("hidden");

  if ((mode === "it-es" || mode === "falsos") && vocabulario.length < 4) {
    warning.textContent = "Se necesitan al menos 4 palabras en la base de datos para el modo de opción múltiple.";
    warning.classList.remove("hidden");
    return;
  }

  const size = Math.min(SESSION_SIZE, pool.length);
  const words = pickSessionWords(pool, size);

  session = { mode, blockId, allBlocks, words, index: 0, correctCount: 0, results: [] };
  showScreen("practice");
  renderQuestion();
}

function renderQuestion() {
  const word = session.words[session.index];
  const question = buildQuestion(word, session.mode);

  document.getElementById("session-counter").textContent = `${session.index + 1}/${session.words.length}`;
  document.getElementById("session-progress-bar").style.width =
    Math.round((session.index / session.words.length) * 100) + "%";

  document.getElementById("word-card-category").textContent = BLOCK_LABELS[word.category];
  document.getElementById("word-card-main").textContent = question.prompt;
  document.getElementById("word-card-sub").textContent = question.sub || "";
  document.getElementById("word-card-ffbadge").classList.toggle("hidden", !word.falseFriend);

  document.getElementById("feedback-area").classList.add("hidden");
  document.getElementById("feedback-area").innerHTML = "";
  document.getElementById("next-question-btn").classList.add("hidden");

  const answerArea = document.getElementById("answer-area");
  answerArea.innerHTML = "";

  if (question.type === "choice") {
    answerArea.className = "answer-area choice-grid";
    question.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt.label;
      btn.addEventListener("click", () => handleAnswer(opt.correct, word, question, btn));
      answerArea.appendChild(btn);
    });
  } else {
    answerArea.className = "answer-area";
    const row = document.createElement("div");
    row.className = "text-answer-row";
    const input = document.createElement("input");
    input.type = "text";
    input.autocomplete = "off";
    input.placeholder = "Escribe la respuesta en italiano...";
    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "Comprobar";

    const submit = () => {
      const correct = normalizeText(input.value) === normalizeText(word.it);
      handleAnswer(correct, word, question, null, input.value);
    };
    submitBtn.addEventListener("click", submit);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submit();
    });

    row.appendChild(input);
    row.appendChild(submitBtn);
    answerArea.appendChild(row);

    const accentRow = document.createElement("div");
    accentRow.className = "accent-row";
    ["à", "è", "é", "ì", "ò", "ù"].forEach((ch) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "accent-btn";
      b.textContent = ch;
      b.addEventListener("click", () => {
        input.value += ch;
        input.focus();
      });
      accentRow.appendChild(b);
    });
    answerArea.appendChild(accentRow);

    input.focus();
  }
}

function handleAnswer(correct, word, question, clickedBtn, userText) {
  // deshabilita la interacción tras responder
  document.querySelectorAll(".option-btn").forEach((b) => (b.disabled = true));
  document.querySelectorAll(".text-answer-row input, .text-answer-row button, .accent-btn").forEach((el) => {
    el.disabled = true;
  });

  if (question.type === "choice") {
    document.querySelectorAll(".option-btn").forEach((b) => {
      const isCorrectLabel = b.textContent === word.es;
      if (isCorrectLabel) b.classList.add("correct");
      else if (b === clickedBtn) b.classList.add("incorrect");
    });
  }

  updateProgress(word, correct);
  saveState();

  session.correctCount += correct ? 1 : 0;
  session.results.push({ word, correct });

  const feedback = document.getElementById("feedback-area");
  feedback.classList.remove("hidden", "correct", "incorrect");
  feedback.classList.add(correct ? "correct" : "incorrect");

  let html = "";
  if (correct) {
    html += `<div class="feedback-title">✅ ¡Correcto!</div>`;
  } else {
    const correctAnswer = question.type === "choice" ? word.es : word.it;
    html += `<div class="feedback-title">❌ Incorrecto</div><div>Respuesta correcta: <strong>${correctAnswer}</strong></div>`;
  }
  if (word.falseFriend) {
    html += `<div class="feedback-hint">💡 ${word.hint}</div>`;
  }
  feedback.innerHTML = html;

  const nextBtn = document.getElementById("next-question-btn");
  nextBtn.classList.remove("hidden");
  nextBtn.textContent = session.index + 1 < session.words.length ? "Siguiente →" : "Ver resumen →";
}

document.getElementById("next-question-btn").addEventListener("click", () => {
  session.index++;
  if (session.index >= session.words.length) {
    finishSession();
  } else {
    renderQuestion();
  }
});

document.getElementById("exit-session-btn").addEventListener("click", () => {
  if (session && session.index > 0 && confirm("¿Salir de la sesión? Las palabras ya respondidas mantienen su progreso guardado.")) {
    session = null;
    updateBlockStatuses();
    saveState();
    renderHome();
    showScreen("home");
  } else if (!session || session.index === 0) {
    session = null;
    renderHome();
    showScreen("home");
  }
});

function finishSession() {
  const record = {
    date: new Date().toISOString(),
    mode: session.mode,
    blockId: session.allBlocks ? "todos" : session.blockId || session.mode,
    correct: session.correctCount,
    total: session.words.length,
  };
  state.stats.sessions.unshift(record);
  state.stats.sessions = state.stats.sessions.slice(0, 50);

  const beforeUnlocked = BLOCK_ORDER.filter((id) => state.blocks[id].unlocked).length;
  updateBlockStatuses();
  const afterUnlocked = BLOCK_ORDER.filter((id) => state.blocks[id].unlocked).length;
  saveState();

  renderSummary(record, afterUnlocked > beforeUnlocked);
  showScreen("summary");
}

function renderSummary(record, unlockedNew) {
  const pct = record.total ? Math.round((record.correct / record.total) * 100) : 0;
  document.getElementById("summary-title").textContent =
    pct >= 80 ? "¡Excelente sesión! 🎉" : "Sesión completada";

  const grid = document.getElementById("summary-grid");
  grid.innerHTML = `
    <div class="summary-stat"><div class="summary-stat-value">${record.correct}/${record.total}</div><div class="summary-stat-label">Aciertos</div></div>
    <div class="summary-stat"><div class="summary-stat-value">${pct}%</div><div class="summary-stat-label">Precisión</div></div>
    <div class="summary-stat"><div class="summary-stat-value">${state.stats.currentStreak}</div><div class="summary-stat-label">Racha actual</div></div>
    <div class="summary-stat"><div class="summary-stat-value">${state.stats.bestStreak}</div><div class="summary-stat-label">Récord de racha</div></div>
  `;

  const existingNote = document.querySelector(".block-unlock-note");
  if (existingNote) existingNote.remove();
  if (unlockedNew) {
    const note = document.createElement("div");
    note.className = "block-unlock-note";
    note.textContent = "🔓 ¡Has desbloqueado un nuevo bloque temático!";
    document.getElementById("summary-grid").insertAdjacentElement("afterend", note);
  }
}

document.getElementById("summary-retry-btn").addEventListener("click", () => {
  const { mode, blockId, allBlocks } = session
    ? { mode: session.mode, blockId: session.blockId, allBlocks: session.allBlocks }
    : currentSelection();
  startSession(mode, blockId, allBlocks);
});

document.getElementById("summary-home-btn").addEventListener("click", () => {
  session = null;
  renderHome();
  showScreen("home");
});

/* =========================================================================
   RENDER: ESTADÍSTICAS
   ========================================================================= */

function topProblemWords() {
  return Object.entries(state.progress)
    .map(([key, prog]) => ({ key, prog, word: findWordByKey(key) }))
    .filter((x) => x.prog.incorrect > 0 && x.word)
    .sort((a, b) => b.prog.incorrect - a.prog.incorrect)
    .slice(0, 10);
}

function renderStats() {
  const s = state.stats;
  const globalPct = s.totalAnswered ? Math.round((s.totalCorrect / s.totalAnswered) * 100) : 0;

  document.getElementById("stats-summary-grid").innerHTML = `
    <div class="summary-stat"><div class="summary-stat-value">${s.currentStreak}</div><div class="summary-stat-label">Racha actual</div></div>
    <div class="summary-stat"><div class="summary-stat-value">${s.bestStreak}</div><div class="summary-stat-label">Récord de racha</div></div>
    <div class="summary-stat"><div class="summary-stat-value">${globalPct}%</div><div class="summary-stat-label">Precisión global</div></div>
    <div class="summary-stat"><div class="summary-stat-value">${s.totalAnswered}</div><div class="summary-stat-label">Respondidas</div></div>
  `;

  const catGrid = document.getElementById("category-progress");
  catGrid.innerHTML = "";
  BLOCK_ORDER.forEach((id) => {
    const pct = Math.round(blockMastery(id) * 100);
    const row = document.createElement("div");
    row.className = "category-progress-row";
    row.innerHTML = `
      <div class="category-progress-label">${BLOCK_LABELS[id]}</div>
      <div class="category-progress-bar"><div class="category-progress-bar-fill" style="width:${pct}%"></div></div>
      <div class="category-progress-pct">${pct}%</div>
    `;
    catGrid.appendChild(row);
  });

  const problemEl = document.getElementById("problem-words");
  const problems = topProblemWords();
  if (problems.length === 0) {
    problemEl.innerHTML = `<p class="empty-note">Todavía no hay suficientes datos. ¡Practica un poco!</p>`;
  } else {
    problemEl.innerHTML = problems
      .map(
        (p) => `
      <div class="problem-word-row">
        <span>${p.word.it} <span class="muted">— ${p.word.es}</span></span>
        <span class="problem-word-count">${p.prog.incorrect} fallo${p.prog.incorrect === 1 ? "" : "s"}</span>
      </div>`
      )
      .join("");
  }

  const historyEl = document.getElementById("session-history");
  if (s.sessions.length === 0) {
    historyEl.innerHTML = `<p class="empty-note">Aún no has completado ninguna sesión.</p>`;
  } else {
    historyEl.innerHTML = s.sessions
      .slice(0, 20)
      .map((rec) => {
        const pct = rec.total ? Math.round((rec.correct / rec.total) * 100) : 0;
        const blockLabel = BLOCK_LABELS[rec.blockId] || (rec.blockId === "todos" ? "Todos los bloques" : "");
        return `
      <div class="session-history-row">
        <span>${formatDate(rec.date)} · ${MODE_LABELS[rec.mode] || rec.mode}${blockLabel ? " · " + blockLabel : ""}</span>
        <span>${rec.correct}/${rec.total} (${pct}%)</span>
      </div>`;
      })
      .join("");
  }
}

document.getElementById("reset-progress-btn").addEventListener("click", () => {
  if (confirm("Esto borrará todo tu progreso guardado (cajas, estadísticas, historial). ¿Continuar?")) {
    state = createDefaultState();
    saveState();
    renderStats();
    renderHome();
    showScreen("home");
  }
});

/* =========================================================================
   RENDER: FALSOS AMIGOS
   ========================================================================= */

function renderFalseFriends() {
  const grid = document.getElementById("ff-grid");
  const ffWords = vocabulario.filter((w) => w.falseFriend);
  grid.innerHTML = "";
  ffWords.forEach((w) => {
    const card = document.createElement("div");
    card.className = "ff-card";
    card.innerHTML = `
      <div class="ff-card-inner">
        <div class="ff-card-face ff-card-front">
          <div class="ff-card-word">${w.it}</div>
          <div class="ff-card-cat">⚠️ toca para revelar</div>
        </div>
        <div class="ff-card-face ff-card-back">
          <div class="ff-card-word">${w.es}</div>
          <div>${w.hint}</div>
        </div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    grid.appendChild(card);
  });
}

document.getElementById("ff-quiz-btn").addEventListener("click", () => {
  startSession("falsos", null, false);
});

/* =========================================================================
   EVENTOS GLOBALES DE NAVEGACIÓN Y SELECCIÓN
   ========================================================================= */

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.screen;
    if (target === "home") renderHome();
    if (target === "stats") renderStats();
    if (target === "falsos") renderFalseFriends();
    showScreen(target);
  });
});

document.querySelectorAll(".mode-card").forEach((card) => {
  card.addEventListener("click", () => {
    selectedMode = card.dataset.mode;
    renderHome();
  });
});

document.getElementById("toggle-all-blocks").addEventListener("change", renderHome);

document.getElementById("start-session-btn").addEventListener("click", () => {
  const { mode, blockId, allBlocks } = currentSelection();
  startSession(mode, blockId, allBlocks);
});

/* =========================================================================
   INICIALIZACIÓN
   ========================================================================= */

updateBlockStatuses();
saveState();
renderHome();
showScreen("home");
