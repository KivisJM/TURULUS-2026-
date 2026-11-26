const demoPlaces = [
  {id:1,name:"Природные панорамы",category:"Природа",description:"Красивые природные локации для прогулок и путешествий.",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=650&q=80"},
  {id:2,name:"Исторические памятники",category:"История",description:"Знакомство с историей и наследием родного края.",image:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=650&q=80"},
  {id:3,name:"Музей и краеведение",category:"Культура",description:"Экспозиции о прошлом, традициях и жизни района.",image:"https://images.unsplash.com/photo-1566127992631-137a642a90f4?auto=format&fit=crop&w=650&q=80"},
  {id:4,name:"Место отдыха у природы",category:"Отдых",description:"Спокойная остановка, чтобы отдохнуть и насладиться видом.",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=650&q=80"},
  {id:5,name:"Местные мастера",category:"Бизнес",description:"Знакомство с местными мастерами, товарами и услугами.",image:"https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=650&q=80"},
  {id:6,name:"Лесные маршруты",category:"Природа",description:"Идеи для спокойных прогулок на природе.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=650&q=80"}
];

const grid = document.querySelector("#placesGrid");
const filters = document.querySelector("#filters");
const searchInput = document.querySelector("#searchInput");
let selectedCategory = "Все";
let searchQuery = "";

function renderPlaces() {
  const results = demoPlaces.filter(place => {
    const categoryMatches = selectedCategory === "Все" || place.category === selectedCategory;
    const text = `${place.name} ${place.category} ${place.description}`.toLowerCase();
    return categoryMatches && text.includes(searchQuery.toLowerCase());
  });

  grid.innerHTML = results.length ? results.map(place => `
    <article class="place-card">
      <div class="place-image" style="background-image:url('${place.image}')"></div>
      <div class="place-body">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
        <span class="tag">${place.category}</span>
      </div>
    </article>
  `).join("") : `<div class="empty">Ничего не найдено. Попробуйте изменить запрос.</div>`;
}

function setCategory(category) {
  selectedCategory = category;
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === category);
  });
  document.querySelectorAll("[data-category]").forEach(button => {
    button.classList.toggle("selected", button.dataset.category === category);
  });
  renderPlaces();
  document.querySelector("#catalog").scrollIntoView({behavior:"smooth"});
}

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (button) setCategory(button.dataset.filter);
});

document.querySelector(".categories").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchQuery = searchInput.value.trim();
  selectedCategory = "Все";
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === "Все");
  });
  renderPlaces();
  document.querySelector("#catalog").scrollIntoView({behavior:"smooth"});
});

document.querySelector("#showAll").addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  setCategory("Все");
});

document.querySelector("#menuToggle").addEventListener("click", () => {
  document.querySelector("#navigation").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => document.querySelector("#navigation").classList.remove("open"));
});

async function checkApi() {
  const status = document.querySelector("#apiStatus");
  try {
    const response = await fetch("/api/health");
    if (!response.ok) throw new Error("API error");
    const data = await response.json();
    status.textContent = `Сервер подключён · ${data.status}`;
  } catch {
    status.textContent = "Нет соединения с API";
  }
}

renderPlaces();
checkApi();
