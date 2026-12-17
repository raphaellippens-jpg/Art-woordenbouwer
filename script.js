const DEFAULT_NOUNS = [
  "mens",
  "persoon",
  "man",
  "vrouw",
  "kind",
  "baby",
  "jongen",
  "meisje",
  "vader",
  "moeder",
  "papa",
  "mama",
  "broer",
  "zus",
  "zoon",
  "dochter",
  "opa",
  "oma",
  "grootvader",
  "grootmoeder",
  "oom",
  "tante",
  "neef",
  "nicht",
  "vriend",
  "vriendin",
  "buurman",
  "buurvrouw",
  "leraar",
  "lerares",
  "leerling",
  "student",
  "dokter",
  "verpleegkundige",
  "tandarts",
  "politieagent",
  "brandweerman",
  "kok",
  "bakker",
  "slager",
  "boer",
  "arbeider",
  "collega",
  "baas",
  "klant",
  "gast",
  "bezoeker",
  "bestuurder",
  "chauffeur",
  "kapper",
  "huis",
  "woning",
  "appartement",
  "kamer",
  "slaapkamer",
  "badkamer",
  "keuken",
  "woonkamer",
  "zolder",
  "kelder",
  "gang",
  "trap",
  "deur",
  "raam",
  "muur",
  "vloer",
  "plafond",
  "dak",
  "schoorsteen",
  "tuin",
  "terras",
  "balkon",
  "garage",
  "schuur",
  "hek",
  "poort",
  "sleutel",
  "slot",
  "bel",
  "lamp",
  "licht",
  "tafel",
  "stoel",
  "zetel",
  "bank",
  "kast",
  "bed",
  "matras",
  "kussen",
  "deken",
  "laken",
  "spiegel",
  "klok",
  "wekker",
  "gordijn",
  "tapijt",
  "vaas",
  "bord",
  "kom",
  "glas",
  "kop",
  "tas",
  "boek",
  "schrift",
  "pen",
  "potlood",
  "gom",
  "lat",
  "schaar",
  "lijm",
  "map",
  "rugzak",
  "agenda",
  "kalender",
  "brief",
  "kaart",
  "envelop",
  "postzegel",
  "krant",
  "tijdschrift",
  "verhaal",
  "roman",
  "gedicht",
  "woord",
  "zin",
  "letter",
  "taal",
  "vraag",
  "antwoord",
  "les",
  "school",
  "klas",
  "klaslokaal",
  "computer",
  "laptop",
  "tablet",
  "telefoon",
  "gsm",
  "scherm",
  "toetsenbord",
  "muis",
  "printer",
  "camera",
  "foto",
  "video",
  "film",
  "muziek",
  "lied",
  "geluid",
  "radio",
  "televisie",
  "spel",
  "game",
  "controller",
  "internet",
  "website",
  "bericht",
  "email",
  "bestand",
  "programma",
  "app",
  "oplader",
  "kabel",
  "stekker",
  "batterij",
  "koptelefoon",
  "microfoon",
  "luidspreker",
  "fiets",
  "auto",
  "bus",
  "trein",
  "tram",
  "metro",
  "vliegtuig",
  "helikopter",
  "boot",
  "schip",
  "vrachtwagen",
  "tractor",
  "motor",
  "scooter",
  "step",
  "skateboard",
  "aanhangwagen",
  "wagen",
  "wiel",
  "band",
  "rem",
  "stuur",
  "zadel",
  "pedaal",
  "ketting",
  "helm",
  "ticket",
  "kaartje",
  "station",
  "halte",
  "luchthaven",
  "haven",
  "straat",
  "weg",
  "snelweg",
  "plein",
  "kruispunt",
  "rotonde",
  "brug",
  "tunnel",
  "stoep",
  "fietspad",
  "parkeerplaats",
  "parking",
  "verkeerslicht",
  "verkeersbord",
  "route",
  "reis",
  "vakantie",
  "hotel",
  "tent",
  "koffer",
  "paspoort",
  "identiteitskaart",
  "portemonnee",
  "geld",
  "munt",
  "biljet",
  "bankkaart",
  "rekening",
  "prijs",
  "korting",
  "winkel",
  "supermarkt",
  "markt",
  "bakkerij",
  "slagerij",
  "apotheek",
  "restaurant",
  "café",
  "kassa",
  "winkelkar",
  "mand",
  "zak",
  "doos",
  "pakket",
  "cadeau",
  "geschenk",
  "product",
  "artikel",
  "merk",
  "maat",
  "kleding",
  "jas",
  "mantel",
  "trui",
  "hemd",
  "shirt",
  "broek",
  "jeans",
  "rok",
  "jurk",
  "short",
  "onderbroek",
  "sok",
  "schoen",
  "laars",
  "pantoffel",
  "slipper",
  "riem",
  "hoed",
  "muts",
  "pet",
  "sjaal",
  "handschoen",
  "want",
  "bril",
  "zonnebril",
  "horloge",
  "ring",
  "armband",
  "oorbel",
  "knoop",
  "rits",
  "stof",
  "katoen",
  "wol",
  "zijde",
  "leer",
  "vest",
  "gilet",
  "blouse",
  "cardigan",
  "kostuum",
  "uniform",
  "pyjama",
  "badjas",
  "zwemkleding",
  "bikini",
  "zwembroek",
  "panty",
  "kledingstuk",
  "voedsel",
  "maaltijd",
  "ontbijt",
  "lunch",
  "middagmaal",
  "avondeten",
  "brood",
  "boter",
  "kaas",
  "melk",
  "yoghurt",
  "room",
  "ei",
  "vlees",
  "kip",
  "rundvlees",
  "varkensvlees",
  "vis",
  "zalm",
  "tonijn",
  "worst",
  "ham",
  "spek",
  "rijst",
  "pasta",
  "noedel",
  "aardappel",
  "friet",
  "puree",
  "soep",
  "salade",
  "groente",
  "fruit",
  "appel",
  "peer",
  "banaan",
  "sinaasappel",
  "mandarijn",
  "citroen",
  "limoen",
  "druif",
  "aardbei",
  "framboos",
  "bosbes",
  "braam",
  "kers",
  "perzik",
  "abrikoos",
  "pruim",
  "meloen",
  "watermeloen",
  "ananas",
  "mango",
  "kiwi",
  "avocado",
  "tomaat",
  "komkommer",
  "wortel",
  "ui",
  "knoflook",
  "paprika",
  "sla",
  "spinazie",
  "broccoli",
  "bloemkool",
  "kool",
  "courgette",
  "aubergine",
  "pompoen",
  "erwt",
  "boon",
  "linze",
  "maïs",
  "champignon",
  "paddenstoel",
  "prei",
  "selder",
  "biet",
  "radijs",
  "asperge",
  "noten",
  "amandel",
  "hazelnoot",
  "walnoot",
  "pinda",
  "chocolade",
  "snoep",
  "koek",
  "koekje",
  "taart",
  "cake",
  "gebak",
  "ijs",
  "jam",
  "honing",
  "suiker",
  "zout",
  "peper",
  "olie",
  "azijn",
  "saus",
  "mayonaise",
  "ketchup",
  "mosterd",
  "water",
  "sap",
  "frisdrank",
  "koffie",
  "thee",
  "limonade",
  "bier",
  "wijn",
  "dier",
  "hond",
  "kat",
  "paard",
  "koe",
  "stier",
  "varken",
  "schaap",
  "geit",
  "haan",
  "eend",
  "gans",
  "kalkoen",
  "konijn",
  "hamster",
  "rat",
  "cavia",
  "schildpad",
  "slang",
  "hagedis",
  "kikker",
  "pad",
  "haai",
  "dolfijn",
  "walvis",
  "zeehond",
  "otter",
  "vos",
  "wolf",
  "beer",
  "leeuw",
  "tijger",
  "olifant",
  "giraf",
  "zebra",
  "aap",
  "gorilla",
  "hert",
  "ree",
  "eland",
  "everzwijn",
  "egel",
  "eekhoorn",
  "vleermuis",
  "uil",
  "arend",
  "adelaar",
  "duif",
  "mus",
  "merel",
  "kraai",
  "meeuw",
  "zwaan",
  "ooievaar",
  "specht",
  "papegaai",
  "pauw",
  "vlinder",
  "bij",
  "wesp",
  "mier",
  "vlieg",
  "mug",
  "spin",
  "kever",
  "libel",
  "rups",
  "slak",
  "worm",
  "krab",
  "kreeft",
  "garnaal",
  "schelp",
  "koraal",
  "plant",
  "boom",
  "struik",
  "bloem",
  "gras",
  "blad",
  "tak",
  "stam",
  "zaad",
  "vrucht",
  "bos",
  "park",
  "weide",
  "veld"
];

const VOWELS = ["à", "è", "ì", "ò", "ù", "ā", "ē", "ī", "ō", "ū", "c", "y", "x"];
const CONSONANTS = ["b", "d", "f", "g", "j", "k", "l", "m", "n", "p", "q", "r", "s", "t", "v", "w", "z"];
const ALL_LETTERS = [...VOWELS, ...CONSONANTS];
const RARE_LETTERS = new Set(["z", "y", "x", "q", "c"]);

const STARTERS = new Set([...VOWELS, ..."b d f g j k l m n p q r s t w".split(" ")]);
const ENDERS = new Set("f g j k l m n q s w z".split(" "));

// Allowed followers copied from the current Ārt phonotactic chart.
const FOLLOWERS = {
  ...Object.fromEntries(VOWELS.map(letter => [letter, [...CONSONANTS]])),
  b: [...VOWELS, "l", "r", "w"],
  d: [...VOWELS, "l", "r", "w"],
  f: [...VOWELS, "l", "r", "w"],
  g: [...VOWELS, "l", "r", "w"],
  j: [...VOWELS],
  k: [...VOWELS, "l", "r", "w"],
  l: [...VOWELS, "r", "w"],
  m: [...VOWELS],
  n: [...VOWELS],
  p: [...VOWELS, "l", "r", "w"],
  q: [...VOWELS, "l", "r", "w"],
  r: [...VOWELS, "l", "w"],
  s: [...ALL_LETTERS],
  t: [...VOWELS, "l", "r", "w"],
  v: [...VOWELS],
  w: [...VOWELS],
  z: [...VOWELS, "l", "r", "w"]
};

const $ = (id) => document.getElementById(id);
const nounInput = $("nounInput");
const results = $("results");
const statusLine = $("status");
const copyAllBtn = $("copyAllBtn");
let generatedPairs = [];

nounInput.value = DEFAULT_NOUNS.join("\n");
updateCount();

function updateCount() {
  const count = nounInput.value.split(/\r?\n/).map(x => x.trim()).filter(Boolean).length;
  $("wordCount").textContent = `${count} woord${count === 1 ? "" : "en"}`;
}

nounInput.addEventListener("input", updateCount);
$("resetBtn").addEventListener("click", () => {
  nounInput.value = DEFAULT_NOUNS.join("\n");
  updateCount();
  setStatus("De standaardlijst is hersteld.", "success");
});

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function allowedFollowers(letter) {
  return FOLLOWERS[letter] || [];
}

function hasDoubleLetter(word) {
  for (let i = 1; i < word.length; i++) {
    if (word[i] === word[i - 1]) return true;
  }
  return false;
}

function buildWord(targetLength, used, shouldContainRare) {
  if (targetLength === 2) {
    for (let attempt = 0; attempt < 3000; attempt++) {
      const first = randomItem([...STARTERS]);
      const endings = allowedFollowers(first).filter(next =>
        ENDERS.has(next) && next !== first &&
        (shouldContainRare
          ? (RARE_LETTERS.has(first) || RARE_LETTERS.has(next))
          : (!RARE_LETTERS.has(first) && !RARE_LETTERS.has(next)))
      );
      if (!endings.length) continue;
      const word = first + randomItem(endings);
      if (!hasDoubleLetter(word) && !used.has(word)) return word;
    }
    return null;
  }

  const prefixLength = targetLength - 2;
  for (let attempt = 0; attempt < 5000; attempt++) {
    let prefix = randomItem([...STARTERS]);
    let valid = true;
    while (prefix.length < prefixLength) {
      const choices = allowedFollowers(prefix[prefix.length - 1])
        .filter(letter => letter !== prefix[prefix.length - 1]);
      if (!choices.length) { valid = false; break; }
      prefix += randomItem(choices);
    }
    if (!valid || hasDoubleLetter(prefix)) continue;

    const firstOptions = allowedFollowers(prefix[prefix.length - 1])
      .filter(letter => letter !== prefix[prefix.length - 1]);
    const pairs = [];
    for (const first of firstOptions) {
      for (const second of allowedFollowers(first)) {
        if (!ENDERS.has(second) || second === first) continue;
        const word = prefix + first + second;
        if (hasDoubleLetter(word)) continue;
        const hasRare = [...word].some(letter => RARE_LETTERS.has(letter));
        if (hasRare === shouldContainRare) pairs.push(first + second);
      }
    }
    if (!pairs.length) continue;
    const word = prefix + randomItem(pairs);
    if (word.length === targetLength && !used.has(word)) return word;
  }
  return null;
}

function setStatus(message, type = "") {
  statusLine.textContent = message;
  statusLine.className = `status ${type}`;
}

function generate() {
  const min = Number.parseInt($("minLength").value, 10);
  const max = Number.parseInt($("maxLength").value, 10);
  if (!Number.isInteger(min) || !Number.isInteger(max) || min < 2 || max > 20 || min > max) {
    setStatus("Kies een minimum en maximum tussen 2 en 20. Het minimum mag niet groter zijn dan het maximum.", "error");
    return;
  }

  const nouns = [...new Set(nounInput.value.split(/\r?\n/).map(x => x.trim()).filter(Boolean))];
  if (!nouns.length) {
    setStatus("Voeg eerst minstens één Nederlands woord toe.", "error");
    return;
  }

  const used = new Set();
  const output = [];
  let failed = 0;

  for (const noun of nouns) {
    // The target length is selected once and remains fixed for this noun.
    const targetLength = min + Math.floor(Math.random() * (max - min + 1));
    const shouldContainRare = Math.random() < (1 / 6);
    const artWord = buildWord(targetLength, used, shouldContainRare);
    if (!artWord) { failed++; continue; }
    used.add(artWord);
    output.push({ noun, artWord, plural: artWord + "òn" });
  }

  generatedPairs = output;
  renderResults(output);
  copyAllBtn.disabled = output.length === 0;
  if (failed) {
    setStatus(`${output.length} woorden gegenereerd. ${failed} konden niet uniek worden aangemaakt; probeer een groter lengtebereik.`, "error");
  } else {
    setStatus(`${output.length} unieke Ārt-woorden gegenereerd.`, "success");
  }
}

function renderResults(items) {
  results.innerHTML = "";
  if (!items.length) {
    results.className = "results empty";
    results.textContent = "Er konden geen woorden worden gegenereerd.";
    return;
  }
  results.className = "results";
  for (const item of items) {
    const row = document.createElement("div");
    row.className = "result-row";
    const art = document.createElement("span");
    art.className = "art-word";
    art.textContent = item.artWord;
    const plural = document.createElement("span");
    plural.className = "plural-word";
    plural.textContent = item.plural;
    const dutch = document.createElement("span");
    dutch.className = "dutch";
    dutch.textContent = item.noun;
    const copy = document.createElement("button");
    copy.className = "copy-one";
    copy.type = "button";
    copy.textContent = "Kopieer";
    copy.addEventListener("click", () => copyText(`${item.noun}\t${item.artWord}`, copy));
    row.append(art, dutch, copy);
    results.append(row);
  }
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const old = button.textContent;
    button.textContent = "Gekopieerd!";
    setTimeout(() => button.textContent = old, 1200);
  } catch {
    setStatus("Kopiëren is niet beschikbaar. Selecteer de tekst en kopieer handmatig.", "error");
  }
}

$("generateBtn").addEventListener("click", generate);
copyAllBtn.addEventListener("click", () => {
  const text = generatedPairs.map(item => `${item.noun}\t${item.artWord}`).join("\n");
  copyText(text, copyAllBtn);
});
