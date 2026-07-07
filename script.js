const defaultSettings = {
  brand: "Wembo",
  loadingText: "Wembo",
  heroTitle: "Gorilla Tag'i ogren",
  heroSubtitle: "Hareket, topluluk, kozmetikler, eventler ve baslangic ipuclariyla oyuna hizli gir.",
  gameTitle: "Gorilla Tag'a basla",
  accent: "#45e36f",
  announcement: "",
  backgroundImage: "",
  cardImages: Array(8).fill("")
};

const adminPasswordHash = "8399c52d39ea989c4be323a08dbe6b294bae6f22462dabe94609affb99c6dcb3";
const storageKey = "wembo-site-settings";
let publishedSettings = {};
let currentLanguage = localStorage.getItem("wembo-language") || "tr";

const guideData = [
  {
    key: "how",
    title: { tr: "Nasil oynanir", en: "How to play", de: "So spielst du", es: "Como jugar", fr: "Comment jouer" },
    text: {
      tr: "Kollarinla zemini it, duvarlardan sek ve ivmeni koru. Hiz ayaklardan degil, ellerden gelir.",
      en: "Push the ground with your arms, bounce from walls, and keep momentum. Speed comes from your hands.",
      de: "Stosse dich mit den Armen ab, springe von Waenden und halte dein Tempo.",
      es: "Empuja el suelo con los brazos, rebota en paredes y conserva el impulso.",
      fr: "Pousse le sol avec tes bras, rebondis sur les murs et garde ton elan."
    }
  },
  {
    key: "respect",
    title: { tr: "Toplum ve saygi", en: "Community and respect", de: "Community und Respekt", es: "Comunidad y respeto", fr: "Communaute et respect" },
    text: {
      tr: "Oyunculara iyi davran, rahatsiz edici sozlerden uzak dur ve lobiyi herkes icin eglenceli tut.",
      en: "Treat players well, avoid harmful language, and keep lobbies fun for everyone.",
      de: "Behandle andere gut, vermeide verletzende Sprache und halte Lobbys freundlich.",
      es: "Trata bien a todos, evita lenguaje danino y manten el lobby divertido.",
      fr: "Respecte les joueurs, evite les propos blessants et garde le lobby agreable."
    }
  },
  {
    key: "mods",
    title: { tr: "Steam VR ve mod yukleme", en: "Steam VR and mods", de: "Steam VR und Mods", es: "Steam VR y mods", fr: "Steam VR et mods" },
    text: {
      tr: "Mod menu indirirken guvenilir kaynak kullan, kurallari oku ve cevrimici oyunda hileden uzak dur.",
      en: "Use trusted sources for mod menus, read the rules, and avoid cheating online.",
      de: "Nutze vertrauenswuerdige Quellen, lies Regeln und vermeide Cheats online.",
      es: "Usa fuentes confiables, lee reglas y evita trampas en partidas online.",
      fr: "Utilise des sources fiables, lis les regles et evite la triche en ligne."
    }
  },
  {
    key: "maps",
    title: { tr: "Haritalar", en: "Maps", de: "Karten", es: "Mapas", fr: "Cartes" },
    text: {
      tr: "Forest, City ve diger alanlar farkli hareket stilleri ogretir. Her haritada yeni rota dene.",
      en: "Forest, City, and other areas teach different movement styles. Try new routes.",
      de: "Forest, City und andere Bereiche lehren verschiedene Bewegungsarten.",
      es: "Forest, City y otras zonas ensenan estilos de movimiento distintos.",
      fr: "Forest, City et les autres zones apprennent des styles de mouvement differents."
    }
  },
  {
    key: "rules",
    title: { tr: "Kurallar", en: "Rules", de: "Regeln", es: "Reglas", fr: "Regles" },
    text: {
      tr: "Admin cubugunu sadece yapimcilar alir. Kurallara uymak hesabi ve toplulugu korur.",
      en: "Only creators get the admin badge. Following rules protects your account and community.",
      de: "Nur Entwickler erhalten den Admin-Stab. Regeln schuetzen Konto und Community.",
      es: "Solo creadores tienen la barra admin. Seguir reglas protege tu cuenta.",
      fr: "Seuls les createurs ont la barre admin. Les regles protegent ton compte."
    }
  },
  {
    key: "money",
    title: { tr: "Satin alimlar ve gunluk para", en: "Purchases and daily money", de: "Kaeufe und Tagesgeld", es: "Compras y dinero diario", fr: "Achats et monnaie quotidienne" },
    text: {
      tr: "Gunluk shiny rocks biriktir, kozmetikleri acele etmeden sec ve satin almadan once kontrol et.",
      en: "Save daily shiny rocks, choose cosmetics carefully, and check before buying.",
      de: "Spare taegliche Shiny Rocks, waehle Kosmetik sorgfaeltig und pruefe vor dem Kauf.",
      es: "Ahorra shiny rocks diarios, elige cosmeticos con calma y revisa antes de comprar.",
      fr: "Economise les shiny rocks quotidiens, choisis tes cosmetiques et verifie avant achat."
    }
  },
  {
    key: "careful",
    title: { tr: "Dikkat edilmesi gerekenler", en: "Things to watch", de: "Worauf achten", es: "Cosas a cuidar", fr: "A surveiller" },
    text: {
      tr: "Sinirlari iyi ayarla, oyun alani temiz olsun ve uzun oturumlarda mola vermeyi unutma.",
      en: "Set boundaries well, keep your play area clear, and take breaks in long sessions.",
      de: "Setze Grenzen, halte die Spielflaeche frei und mache Pausen.",
      es: "Ajusta limites, despeja el area de juego y toma descansos.",
      fr: "Regle tes limites, garde ton espace libre et fais des pauses."
    }
  },
  {
    key: "tutorial",
    title: { tr: "Tutorial-baslangic", en: "Tutorial-start", de: "Tutorial-Start", es: "Tutorial-inicio", fr: "Tutoriel-depart" },
    text: {
      tr: "Ilk bolumde temel tirmanma, ziplama ve donusleri sakin sakin dene. Hemen hizlanmak zorunda degilsin.",
      en: "Practice climbing, jumping, and turning calmly first. You do not need speed immediately.",
      de: "Uebe zuerst Klettern, Springen und Drehen. Tempo kommt spaeter.",
      es: "Practica escalar, saltar y girar con calma. La velocidad llega despues.",
      fr: "Entraine grimpe, saut et virages doucement. La vitesse viendra apres."
    }
  }
];

const translations = {
  tr: {
    navHome: "Ana Sayfa",
    navGame: "Oyun",
    eyebrow: "Wembo rehberi",
    heroTitle: defaultSettings.heroTitle,
    heroSubtitle: defaultSettings.heroSubtitle,
    startLearning: "Ogrenmeye basla",
    randomTip: "Rastgele bilgi",
    dailyTip: "Gunun bilgisi",
    tipDailyRocks: "Her gun duzenli girersen gunluk 100 shiny rocks kazanirsin.",
    factRocks: "Her gun oyuna girersen 100 shiny rocks alabilir, kozmetiklere harcayabilirsin.",
    factBoost: "Taglenirsen sana boost gelir ve bir sure daha hizli hareket edersin.",
    factFinger: "YouTube kanalini buyutur ve topluluga katkida bulunursan Finger Painter alabilirsin.",
    factEvents: "Eventler, Frank and Beans gibi eglenceli detaylarla oyunu daha canli yapar.",
    gameEyebrow: "Oyun sekmesi",
    gameTitle: defaultSettings.gameTitle,
    gameSubtitle: "Asagidaki 8 alan, baslangictan mod kurulumuna kadar ana konulari hizli ve net anlatir.",
    languageLabel: "Dil secenekleri"
  },
  en: {
    navHome: "Home",
    navGame: "Game",
    eyebrow: "Wembo guide",
    heroTitle: "Learn Gorilla Tag",
    heroSubtitle: "Jump into movement, community, cosmetics, events, and beginner tips.",
    startLearning: "Start learning",
    randomTip: "Random tip",
    dailyTip: "Daily tip",
    tipDailyRocks: "If you log in regularly, you can collect 100 shiny rocks daily.",
    factRocks: "Daily play can reward 100 shiny rocks that you can spend on cosmetics.",
    factBoost: "If you get tagged, a boost helps you move faster for a short time.",
    factFinger: "Grow a YouTube channel and contribute to the community to aim for Finger Painter.",
    factEvents: "Events and playful details like Frank and Beans make the game feel alive.",
    gameEyebrow: "Game tab",
    gameTitle: "Start Gorilla Tag",
    gameSubtitle: "These 8 areas explain the core topics from first steps to mod setup.",
    languageLabel: "Language options"
  },
  de: {
    navHome: "Start",
    navGame: "Spiel",
    eyebrow: "Wembo Guide",
    heroTitle: "Gorilla Tag lernen",
    heroSubtitle: "Bewegung, Community, Kosmetik, Events und Startertipps auf einen Blick.",
    startLearning: "Loslegen",
    randomTip: "Zufallstipp",
    dailyTip: "Tagestipp",
    tipDailyRocks: "Bei regelmaessigem Login kannst du taeglich 100 Shiny Rocks sammeln.",
    factRocks: "Taeglich spielen kann 100 Shiny Rocks bringen, die du fuer Kosmetik nutzt.",
    factBoost: "Wenn du getaggt wirst, hilft dir ein Boost kurz schneller zu werden.",
    factFinger: "Mit einem wachsenden YouTube-Kanal kannst du auf Finger Painter hinarbeiten.",
    factEvents: "Events und Details wie Frank and Beans machen das Spiel lebendig.",
    gameEyebrow: "Spielbereich",
    gameTitle: "Starte Gorilla Tag",
    gameSubtitle: "Diese 8 Felder erklaeren die wichtigsten Themen vom Einstieg bis zu Mods.",
    languageLabel: "Sprachen"
  },
  es: {
    navHome: "Inicio",
    navGame: "Juego",
    eyebrow: "Guia Wembo",
    heroTitle: "Aprende Gorilla Tag",
    heroSubtitle: "Movimiento, comunidad, cosmeticos, eventos y consejos para empezar.",
    startLearning: "Empezar",
    randomTip: "Dato aleatorio",
    dailyTip: "Dato del dia",
    tipDailyRocks: "Si entras con frecuencia, puedes ganar 100 shiny rocks diarios.",
    factRocks: "Jugar cada dia puede darte 100 shiny rocks para cosmeticos.",
    factBoost: "Si te etiquetan, un boost te ayuda a moverte mas rapido un rato.",
    factFinger: "Con un canal de YouTube en crecimiento puedes aspirar a Finger Painter.",
    factEvents: "Los eventos y detalles como Frank and Beans hacen el juego mas vivo.",
    gameEyebrow: "Seccion juego",
    gameTitle: "Empieza Gorilla Tag",
    gameSubtitle: "Estas 8 areas explican lo esencial, desde inicio hasta mods.",
    languageLabel: "Idiomas"
  },
  fr: {
    navHome: "Accueil",
    navGame: "Jeu",
    eyebrow: "Guide Wembo",
    heroTitle: "Apprendre Gorilla Tag",
    heroSubtitle: "Mouvement, communaute, cosmetiques, events et conseils de depart.",
    startLearning: "Commencer",
    randomTip: "Astuce aleatoire",
    dailyTip: "Astuce du jour",
    tipDailyRocks: "En te connectant souvent, tu peux obtenir 100 shiny rocks par jour.",
    factRocks: "Jouer chaque jour peut donner 100 shiny rocks pour des cosmetiques.",
    factBoost: "Si tu es tague, un boost t'aide a accelerer pendant un moment.",
    factFinger: "Avec une chaine YouTube qui grandit, tu peux viser Finger Painter.",
    factEvents: "Les events et details comme Frank and Beans rendent le jeu vivant.",
    gameEyebrow: "Onglet jeu",
    gameTitle: "Commencer Gorilla Tag",
    gameSubtitle: "Ces 8 zones expliquent l'essentiel, du debut aux mods.",
    languageLabel: "Langues"
  }
};

const tips = [
  "Her gun duzenli girersen gunluk 100 shiny rocks kazanirsin.",
  "Taglenince gelen boost'u yeni bir kacis rotasi icin kullan.",
  "Admin cubugu sadece oyunun yapimcilari icindir.",
  "Event zamanlarinda haritalari tekrar gez; genelde yeni detaylar saklanir.",
  "Frank and Beans ikilisi oyunun en sevilen detaylarindan biri gibi dusunulebilir."
];

function normalizeSettings(settings = {}) {
  return {
    ...defaultSettings,
    ...settings,
    cardImages: Array.from({ length: 8 }, (_, index) => settings.cardImages?.[index] || "")
  };
}

function getLocalSettings() {
  return JSON.parse(localStorage.getItem(storageKey) || "{}");
}

function getSettings() {
  return normalizeSettings({ ...publishedSettings, ...getLocalSettings() });
}

function saveSettings(settings) {
  localStorage.setItem(storageKey, JSON.stringify(normalizeSettings(settings)));
}

async function loadPublishedSettings() {
  try {
    const response = await fetch("site-data.json", { cache: "no-store" });
    if (response.ok) {
      publishedSettings = normalizeSettings(await response.json());
    }
  } catch {
    publishedSettings = {};
  }
}

function rightRotate(value, amount) {
  return (value >>> amount) | (value << (32 - amount));
}

function hashText(text) {
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  const words = [];
  const ascii = unescape(encodeURIComponent(text));
  const hash = [];
  const k = [];
  let primeCounter = 0;
  let candidate = 2;

  while (primeCounter < 64) {
    let isPrime = true;
    for (let factor = 2; factor * factor <= candidate; factor += 1) {
      if (candidate % factor === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      if (primeCounter < 8) hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      primeCounter += 1;
    }
    candidate += 1;
  }

  const bitLength = ascii.length * 8;
  for (let index = 0; index < ascii.length; index += 1) {
    words[index >> 2] |= ascii.charCodeAt(index) << (((3 - index) % 4) * 8);
  }
  words[bitLength >> 5] |= 0x80 << (24 - (bitLength % 32));
  words[(((bitLength + 64) >> 9) << 4) + 15] = bitLength;

  for (let block = 0; block < words.length; block += 16) {
    const oldHash = hash.slice(0);
    const w = [];
    for (let index = 0; index < 64; index += 1) {
      if (index < 16) {
        w[index] = words[block + index] | 0;
      } else {
        const gamma0 = rightRotate(w[index - 15], 7) ^ rightRotate(w[index - 15], 18) ^ (w[index - 15] >>> 3);
        const gamma1 = rightRotate(w[index - 2], 17) ^ rightRotate(w[index - 2], 19) ^ (w[index - 2] >>> 10);
        w[index] = (w[index - 16] + gamma0 + w[index - 7] + gamma1) | 0;
      }

      const ch = (hash[4] & hash[5]) ^ (~hash[4] & hash[6]);
      const maj = (hash[0] & hash[1]) ^ (hash[0] & hash[2]) ^ (hash[1] & hash[2]);
      const sigma0 = rightRotate(hash[0], 2) ^ rightRotate(hash[0], 13) ^ rightRotate(hash[0], 22);
      const sigma1 = rightRotate(hash[4], 6) ^ rightRotate(hash[4], 11) ^ rightRotate(hash[4], 25);
      const temp1 = (hash[7] + sigma1 + ch + k[index] + w[index]) | 0;
      const temp2 = (sigma0 + maj) | 0;

      hash.pop();
      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
    }

    for (let index = 0; index < 8; index += 1) {
      hash[index] = (hash[index] + oldHash[index]) | 0;
    }
  }

  return hash
    .map((value) => {
      let hex = "";
      for (let index = 3; index + 1; index -= 1) {
        const byte = (value >> (index * 8)) & 255;
        hex += (byte < 16 ? "0" : "") + byte.toString(16);
      }
      return hex;
    })
    .join("");
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function setStatus(message, isError = false) {
  const messageNode = document.getElementById("loginMessage");
  messageNode.textContent = message;
  messageNode.classList.toggle("error", isError);
  messageNode.classList.add("admin-status");
}

function applySettings() {
  const storedSettings = getLocalSettings();
  const settings = getSettings();
  document.documentElement.style.setProperty("--accent", settings.accent);
  document.documentElement.style.setProperty(
    "--custom-bg",
    settings.backgroundImage ? `linear-gradient(rgba(7, 16, 11, 0.58), rgba(7, 16, 11, 0.74)), url("${settings.backgroundImage}")` : "linear-gradient(transparent, transparent)"
  );
  document.querySelector('[data-admin-bind="brand"]').textContent = settings.brand;
  document.querySelector('[data-admin-bind="loadingText"]').textContent = settings.loadingText;
  ["heroTitle", "heroSubtitle", "gameTitle"].forEach((key) => {
    if (storedSettings[key] || publishedSettings[key]) {
      document.querySelector(`[data-admin-bind="${key}"]`).textContent = settings[key];
    }
  });
  const announcement = document.getElementById("announcement");
  announcement.textContent = settings.announcement;
  announcement.hidden = !settings.announcement.trim();
}

function applyLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("wembo-language", language);
  document.documentElement.lang = language;
  const dictionary = translations[language] || translations.tr;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) node.textContent = dictionary[key];
  });
  renderGuides();
  applySettings();
}

function renderGuides() {
  const settings = getSettings();
  const grid = document.getElementById("guideGrid");
  grid.innerHTML = guideData
    .map((item, index) => {
      const title = item.title[currentLanguage] || item.title.tr;
      const text = item.text[currentLanguage] || item.text.tr;
      const image = settings.cardImages[index];
      const imageStyle = image ? ` style="background-image: url('${image}')"` : "";
      const imageClass = image ? " has-image" : "";
      return `
        <article class="guide-card">
          <div class="card-square${imageClass}" aria-hidden="true"${imageStyle}>
            <span class="card-number">${index + 1}</span>
          </div>
          <div class="card-copy">
            <h3>${title}</h3>
            <p>${text}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCardImageControls() {
  const settings = getSettings();
  const wrapper = document.getElementById("cardImageControls");
  wrapper.innerHTML = guideData
    .map((item, index) => {
      const title = item.title.tr;
      const image = settings.cardImages[index];
      const style = image ? ` style="background-image: url('${image}')"` : "";
      return `
        <div class="image-control">
          <strong>${index + 1}. kare - ${title}</strong>
          <div class="image-preview"${style}></div>
          <input data-card-image="${index}" type="file" accept="image/*" />
          <button class="secondary-action" data-clear-card="${index}" type="button">Fotografi kaldir</button>
        </div>
      `;
    })
    .join("");
}

function populateAdminForm() {
  const settings = getSettings();
  document.querySelectorAll("[data-setting]").forEach((field) => {
    field.value = settings[field.dataset.setting] || "";
  });
  renderCardImageControls();
}

function openAdminPanel() {
  document.getElementById("loginPanel").hidden = true;
  document.getElementById("adminControls").hidden = false;
  populateAdminForm();
}

function downloadSettings() {
  const data = JSON.stringify(getSettings(), null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "site-data.json";
  link.click();
  URL.revokeObjectURL(url);
}

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("is-hidden");
  }, 3000);
});

document.getElementById("languageSelect").value = currentLanguage;
document.getElementById("languageSelect").addEventListener("change", (event) => {
  applyLanguage(event.target.value);
});

document.getElementById("randomTip").addEventListener("click", () => {
  const tip = tips[Math.floor(Math.random() * tips.length)];
  document.getElementById("tipText").textContent = tip;
});

const adminModal = document.getElementById("adminModal");
document.getElementById("adminOpen").addEventListener("click", () => {
  populateAdminForm();
  adminModal.showModal();
});

document.getElementById("loginButton").addEventListener("click", () => {
  const password = document.getElementById("adminPassword").value;
  const passwordHash = hashText(password);
  if (passwordHash !== adminPasswordHash) {
    setStatus("Sifre yanlis. Tekrar dene.", true);
    document.getElementById("adminPassword").focus();
    return;
  }
  setStatus("Giris basarili.");
  openAdminPanel();
});

document.getElementById("adminPassword").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("loginButton").click();
  }
});

document.getElementById("backgroundImageInput").addEventListener("change", async (event) => {
  const settings = getSettings();
  settings.backgroundImage = await fileToDataUrl(event.target.files[0]);
  saveSettings(settings);
  applyLanguage(currentLanguage);
  populateAdminForm();
});

document.getElementById("cardImageControls").addEventListener("change", async (event) => {
  const index = event.target.dataset.cardImage;
  if (index === undefined) return;
  const settings = getSettings();
  settings.cardImages[index] = await fileToDataUrl(event.target.files[0]);
  saveSettings(settings);
  applyLanguage(currentLanguage);
  populateAdminForm();
});

document.getElementById("cardImageControls").addEventListener("click", (event) => {
  const index = event.target.dataset.clearCard;
  if (index === undefined) return;
  const settings = getSettings();
  settings.cardImages[index] = "";
  saveSettings(settings);
  applyLanguage(currentLanguage);
  populateAdminForm();
});

document.getElementById("saveSettings").addEventListener("click", () => {
  const settings = getSettings();
  document.querySelectorAll("[data-setting]").forEach((field) => {
    settings[field.dataset.setting] = field.value;
  });
  saveSettings(settings);
  applyLanguage(currentLanguage);
  populateAdminForm();
});

document.getElementById("exportSettings").addEventListener("click", downloadSettings);

document.getElementById("importSettings").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const imported = JSON.parse(await file.text());
  saveSettings(imported);
  applyLanguage(currentLanguage);
  populateAdminForm();
});

document.getElementById("resetSettings").addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  populateAdminForm();
  applyLanguage(currentLanguage);
});

loadPublishedSettings().then(() => {
  applyLanguage(currentLanguage);
});
