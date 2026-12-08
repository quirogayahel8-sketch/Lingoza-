
const vocabulary = {
  japones: [
    { word: "こんにちは", reading: "Konnichiwa", meaning: "Hola" },
    { word: "ありがとう", reading: "Arigatou", meaning: "Gracias" },
    { word: "水", reading: "Mizu", meaning: "Agua" },
    { word: "猫", reading: "Neko", meaning: "Gato" },
    { word: "友達", reading: "Tomodachi", meaning: "Amigo" }
  ],
  portugues: [
    { word: "Olá", reading: "Olár", meaning: "Hola" },
    { word: "Obrigado", reading: "Obrigadu", meaning: "Gracias" },
    { word: "Água", reading: "Água", meaning: "Agua" },
    { word: "Gato", reading: "Gatu", meaning: "Gato" },
    { word: "Amigo", reading: "Amigu", meaning: "Amigo" }
  ],
  italiano: [
    { word: "Ciao", reading: "Chao", meaning: "Hola" },
    { word: "Grazie", reading: "Gratsie", meaning: "Gracias" },
    { word: "Acqua", reading: "Ákkua", meaning: "Agua" },
    { word: "Gatto", reading: "Gatto", meaning: "Gato" },
    { word: "Amico", reading: "Amiko", meaning: "Amigo" }
  ]
};

const names = {
  japones: "🇯🇵 Japonés",
  portugues: "🇧🇷 Portugués",
  italiano: "🇮🇹 Italiano"
};

let currentLanguage = "japones";
let currentCard = 0;
let xp = Number(localStorage.getItem("lingozaXP")) || 0;
let learned = JSON.parse(localStorage.getItem("lingozaLearned") || "[]");

const $ = id => document.getElementById(id);

function updateProgress() {
  $("xp").textContent = xp;
  $("progress-xp").textContent = xp;
  $("learned").textContent = learned.length;
  $("progress-learned").textContent = learned.length;

  localStorage.setItem("lingozaXP", xp);
  localStorage.setItem("lingozaLearned", JSON.stringify(learned));
}

function selectLanguage(language) {
  currentLanguage = language;
  currentCard = 0;

  $("daily-language").textContent = names[language];

  renderVocabulary();
  renderFlashcard();
}

$("language").addEventListener("change", event => {
  selectLanguage(event.target.value);
});

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => {
    const page = button.dataset.page;

    document.querySelectorAll(".page").forEach(section => {
      section.classList.remove("active");
    });

    document.querySelectorAll(".nav-button").forEach(nav => {
      nav.classList.remove("active");
    });

    $(page).classList.add("active");
    button.classList.add("active");
  });
});

function renderVocabulary() {
  const list = $("vocabulary-list");
  list.innerHTML = "";

  vocabulary[currentLanguage].forEach((item, index) => {
    const key = currentLanguage + "-" + index;
    const isLearned = learned.includes(key);

    const card = document.createElement("div");
    card.className = "progress-card";

    const word = document.createElement("h3");
    word.textContent = item.word;

    const reading = document.createElement("p");
    reading.textContent = item.reading;

    const meaning = document.createElement("p");
    meaning.textContent = item.meaning;

    const button = document.createElement("button");
    button.textContent = isLearned ? "✓ Aprendida" : "Marcar como aprendida";
    button.disabled = isLearned;

    button.addEventListener("click", () => {
      learned.push(key);
      xp += 10;
      updateProgress();
      renderVocabulary();
    });

    card.append(word, reading, meaning, button);
    list.appendChild(card);
  });
}

function renderFlashcard() {
  const area = $("flashcard-area");
  const item = vocabulary[currentLanguage][currentCard];

  area.innerHTML = `
    <div class="progress-card">
      <h2>${item.word}</h2>
      <p>${item.reading}</p>
      <p id="card-answer">Toca el botón para descubrir el significado.</p>
      <button id="reveal-card">Mostrar significado</button>
      <button id="next-card">Siguiente palabra →</button>
    </div>
  `;

  $("reveal-card").addEventListener("click", () => {
    $("card-answer").textContent = item.meaning;
  });

  $("next-card").addEventListener("click", () => {
    currentCard = (currentCard + 1) % vocabulary[currentLanguage].length;
    renderFlashcard();
  });
}

updateProgress();
selectLanguage(currentLanguage);


const japaneseKana = {
  hiragana: [
    ["あ","a",3],["い","i",2],["う","u",2],["え","e",2],["お","o",3],
    ["か","ka",3],["き","ki",3],["く","ku",1],["け","ke",3],["こ","ko",2],
    ["さ","sa",3],["し","shi",1],["す","su",2],["せ","se",3],["そ","so",2],
    ["た","ta",4],["ち","chi",2],["つ","tsu",1],["て","te",1],["と","to",2],
    ["な","na",4],["に","ni",3],["ぬ","nu",2],["ね","ne",2],["の","no",1],
    ["は","ha",3],["ひ","hi",1],["ふ","fu",4],["へ","he",1],["ほ","ho",4],
    ["ま","ma",3],["み","mi",2],["む","mu",3],["め","me",2],["も","mo",3],
    ["や","ya",3],["ゆ","yu",2],["よ","yo",2],
    ["ら","ra",2],["り","ri",2],["る","ru",1],["れ","re",2],["ろ","ro",1],
    ["わ","wa",2],["を","wo",3],["ん","n",1]
  ],

  katakana: [
    ["ア","a",2],["イ","i",2],["ウ","u",3],["エ","e",3],["オ","o",3],
    ["カ","ka",2],["キ","ki",3],["ク","ku",2],["ケ","ke",3],["コ","ko",2],
    ["サ","sa",3],["シ","shi",3],["ス","su",2],["セ","se",2],["ソ","so",2],
    ["タ","ta",3],["チ","chi",3],["ツ","tsu",3],["テ","te",3],["ト","to",2],
    ["ナ","na",2],["ニ","ni",2],["ヌ","nu",2],["ネ","ne",4],["ノ","no",1],
    ["ハ","ha",2],["ヒ","hi",2],["フ","fu",1],["ヘ","he",1],["ホ","ho",4],
    ["マ","ma",2],["ミ","mi",3],["ム","mu",2],["メ","me",2],["モ","mo",3],
    ["ヤ","ya",2],["ユ","yu",2],["ヨ","yo",3],
    ["ラ","ra",2],["リ","ri",2],["ル","ru",2],["レ","re",1],["ロ","ro",3],
    ["ワ","wa",2],["ヲ","wo",3],["ン","n",2]
  ]
};


function openJapanese(type) {
  if (type === "hiragana") {
    document.querySelectorAll(".page").forEach(page => {
      page.classList.remove("active");
    });

    document.getElementById("hiragana-page").classList.add("active");
    renderHiraganaLessons();
    return;
  }

  const area = document.getElementById("japanese-content");

  if (type === "katakana") {
    area.innerHTML = "<h3>ア Katakana</h3><p>Próximamente.</p>";
  }

  if (type === "kanji") {
    area.innerHTML = "<h3>日 Kanjis N5</h3><p>Próximamente.</p>";
  }
}


function openJapaneseHome() {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const japanesePage = document.getElementById("japones");

  if (japanesePage) {
    japanesePage.classList.add("active");
    console.log("Academia de japonés activada");
  }
}



function showKana(type, index) {
  const item = japaneseKana[type][index];

  document.getElementById("kana-detail").innerHTML = `
    <div class="progress-card">
      <h2 style="font-size:70px;text-align:center">${item[0]}</h2>
      <h3 style="text-align:center">Lectura: ${item[1]}</h3>
      <p style="text-align:center">Número de trazos: ${item[2]}</p>
    </div>
  `;
}


function renderHiraganaLessons() {
  const rows = [
    ["Vocales", 0, 5],
    ["Fila K", 5, 10],
    ["Fila S", 10, 15],
    ["Fila T", 15, 20],
    ["Fila N", 20, 25],
    ["Fila H", 25, 30],
    ["Fila M", 30, 35],
    ["Fila Y", 35, 38],
    ["Fila R", 38, 43],
    ["Fila W y N", 43, 46]
  ];

  const area = document.getElementById("hiragana-lessons");

  area.innerHTML = rows.map((row, index) => `
    <button class="category-card"
      onclick="openHiraganaLesson(${index})">
      <strong>Lección ${index + 1}</strong>
      <span>${row[0]}</span>
    </button>
  `).join("");
}
function openHiraganaLesson(index) {
  const rows = [
    { name: "Vocales", start: 0, end: 5 },
    { name: "Fila K", start: 5, end: 10 },
    { name: "Fila S", start: 10, end: 15 },
    { name: "Fila T", start: 15, end: 20 },
    { name: "Fila N", start: 20, end: 25 },
    { name: "Fila H", start: 25, end: 30 },
    { name: "Fila M", start: 30, end: 35 },
    { name: "Fila Y", start: 35, end: 38 },
    { name: "Fila R", start: 38, end: 43 },
    { name: "Fila W y N", start: 43, end: 46 }
  ];

  const row = rows[index];

  document.getElementById("hiragana-lesson-title").textContent =
    `Lección ${index + 1}: ${row.name}`;

  const area = document.getElementById("hiragana-lesson-content");

  area.innerHTML = japaneseKana.hiragana
    .slice(row.start, row.end)
    .map(([char, reading]) => `
      <div class="kana-card">
  <strong>${char}</strong>
  <span>${reading}</span>
  <button onclick="speakKana('${char}')">
    🔊 Escuchar
  </button>
</div>
    `).join("");

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });
currentHiraganaLesson = index;

document.getElementById("hiragana-practice").innerHTML = `
  <h3>¡Comprueba lo que aprendiste!</h3>
  <p>Pon a prueba tu memoria con esta fila.</p>
  <button onclick="startHiraganaPractice(currentHiraganaLesson)">
    Comenzar práctica
  </button>
`;
  document.getElementById("hiragana-lesson-page").classList.add("active");
}

function openHiraganaHome() {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById("hiragana-page").classList.add("active");
}
function speakKana(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "ja-JP";
  speech.rate = 0.8;
  speech.pitch = 1;

  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
}
let practiceIndex = 0;
let currentHiraganaLesson = 0;
let practiceScore = 0;

function startHiraganaPractice(index) {
  const rows = [
    [0, 5], [5, 10], [10, 15], [15, 20], [20, 25],
    [25, 30], [30, 35], [35, 38], [38, 43], [43, 46]
  ];

  const [start, end] = rows[index];

  window.practiceKana = japaneseKana.hiragana.slice(start, end);
  practiceIndex = 0;
  practiceScore = 0;

  showHiraganaQuestion();
}

function showHiraganaQuestion() {
  const area = document.getElementById("hiragana-practice");

  if (practiceIndex >= practiceKana.length) {
    area.innerHTML = `
      <h3>¡Lección completada!</h3>
      <p>Respuestas correctas: ${practiceScore} de ${practiceKana.length}</p>
      <button onclick="startHiraganaPractice(${currentHiraganaLesson})">
        Repetir ejercicio
      </button>
    `;
    return;
  }

  const [character, answer] = practiceKana[practiceIndex];

  const wrongOptions = practiceKana
  .filter(kana => kana[1] !== answer)
  .map(kana => kana[1]);

const shuffledWrong = wrongOptions.sort(() => Math.random() - 0.5);

const options = [
  answer,
  ...shuffledWrong.slice(0, 3)
].sort(() => Math.random() - 0.5);

  area.innerHTML = `
    <h3>¿Cómo se lee este carácter?</h3>
    <div class="practice-character">${character}</div>
    <div class="practice-options">
      ${options.map(option => `
        <button onclick="checkHiraganaAnswer('${option}', '${answer}')">
          ${option}
        </button>
      `).join("")}
    </div>
    <p>Pregunta ${practiceIndex + 1} de ${practiceKana.length}</p>
  `;
}

function checkHiraganaAnswer(selected, correct) {
  const area = document.getElementById("hiragana-practice");

  document.querySelectorAll(".practice-options button").forEach(button => {
    button.disabled = true;
  });

  if (selected === correct) {
    practiceScore++;

    area.insertAdjacentHTML("beforeend", `
      <p class="answer-feedback correct">
        ¡Muy bien! Respuesta correcta.
      </p>
    `);
  } else {
    area.insertAdjacentHTML("beforeend", `
      <p class="answer-feedback incorrect">
        ¡Casi! La respuesta correcta era: ${correct}
      </p>
    `);
  }

  setTimeout(() => {
    practiceIndex++;
    showHiraganaQuestion();
  }, 1200);
}