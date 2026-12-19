// ЗАМЕНИТЕ: ваши услуги и цены. Это ПРИМЕР, цены выдуманы.
// name — название, desc — пояснение, price — цена за единицу в рублях, unit — единица (м², шт.)
// Чтобы добавить услугу, скопируйте одну строку в фигурных скобках { ... }, и не забудьте запятую.
const SERVICES = [
  { name: "Укладка плитки",          desc: "Пол, стены, ванная, кухня",     price: 1500, unit: "м²" },
  { name: "Штукатурка стен",         desc: "По маякам, под обои и покраску", price: 600,  unit: "м²" },
  { name: "Шпаклёвка",               desc: "Под покраску или обои",          price: 400,  unit: "м²" },
  { name: "Поклейка обоев",          desc: "Флизелин, винил, бумажные",      price: 300,  unit: "м²" },
  { name: "Покраска стен и потолка", desc: "Подготовка и покраска",          price: 350,  unit: "м²" },
  { name: "Декоративная штукатурка", desc: "Фактура и цвет подбираем вместе", price: 1800, unit: "м²" },
];

const fmt = n => n.toLocaleString("ru-RU") + " ₽";

// 1. Список услуг
document.getElementById("service-list").innerHTML = SERVICES.map(s => `
  <article class="row service-card">
    <span class="service-number" aria-hidden="true"></span>
    <div class="info">${s.name}<small>${s.desc}</small></div>
    <div class="price">от ${fmt(s.price)} / ${s.unit}</div>
  </article>`).join("");

// 2. Калькулятор
const calc = document.getElementById("calc-rows");
calc.innerHTML = SERVICES.map((s, i) => `
  <div class="row">
    <div class="info">${s.name}<small>${fmt(s.price)} за ${s.unit}</small></div>
    <label>
      <input type="number" min="0" step="1" placeholder="0" data-i="${i}" aria-label="${s.name}, ${s.unit}"> ${s.unit}
    </label>
  </div>`).join("");

function updateTotal() {
  let sum = 0;
  calc.querySelectorAll("input").forEach(input => {
    sum += (Number(input.value) || 0) * SERVICES[input.dataset.i].price;
  });
  document.getElementById("total").textContent = "от " + fmt(sum);
}
calc.addEventListener("input", updateTotal);
updateTotal();

// 3. Год в подвале
document.getElementById("year").textContent = new Date().getFullYear();

// ===== ГЛАВНЫЙ ЭКРАН: перекраска стены и диван-талисман =====
// ЗАМЕНИТЕ/добавьте свои цвета: wall — цвет стены, on — цвет текста на ней, sofa — цвет дивана
const COLORS = [
  { name: "Кобальт", wall: "#7c8bff", on: "#ffffff", sofa: "#ffd23f" },
  { name: "Лимонад", wall: "#ffd23f", on: "#15171a", sofa: "#7a8aff" },
  { name: "Пудра",   wall: "#f6b8c8", on: "#15171a", sofa: "#70ffa7" },
  { name: "Мята",    wall: "#a6e3c8", on: "#15171a", sofa: "#e8553d" },
  { name: "Графит",  wall: "#2a2e33", on: "#ffffff", sofa: "#f6b8c8" },
];
// ЗАМЕНИТЕ: что говорит диван, когда на него нажимают
const PHRASES = ["Привет! Я Диван.", "Ой, щекотно!", "За ремонт!", "Позвоните нам :)", "Только не садитесь в обуви!"];

const hero = document.getElementById("wall");
const paint = document.getElementById("paint");
const sofa = document.getElementById("sofa");
const bubble = document.getElementById("bubble");

function setColors(c) {
  hero.style.setProperty("--wall", c.wall);
  hero.style.setProperty("--on", c.on);
  sofa.style.setProperty("--sofa", c.sofa);
}
function paintWall(c) {
  paint.style.background = c.wall;   // новая краска «проезжает» слева направо
  paint.classList.add("go");
  sofa.style.setProperty("--sofa", c.sofa);
  setTimeout(() => { setColors(c); paint.classList.remove("go"); }, 650);
  bubble.textContent = "Стена «" + c.name + "». Мне нравится!";
}

const sw = document.getElementById("swatches");
sw.innerHTML = COLORS.map((c, i) =>
  `<button class="sw" data-i="${i}" style="background:${c.wall}" aria-label="${c.name}" title="${c.name}"></button>`).join("");
sw.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) paintWall(COLORS[b.dataset.i]);
});

function hop() {
  sofa.classList.remove("hop");
  void sofa.getBoundingClientRect();   // перезапуск анимации
  sofa.classList.add("hop");
  bubble.textContent = PHRASES[Math.floor(Math.random() * PHRASES.length)];
}
sofa.addEventListener("click", hop);
sofa.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") hop(); });

setColors(COLORS[0]);
bubble.textContent = "Привет! Нажми на меня";
