const searchInput = document.getElementById("searchInput");
const suggestionsBox = document.getElementById("suggestions");

// Store services globally
let allServices = [];

// 🔹 FETCH SERVICES FROM BACKEND
async function loadServices() {
  try {
    const res = await fetch("http://localhost:3000/services");
    const data = await res.json();

    allServices = data;

    renderServices(data);
    setupSearch(data);
  } catch (err) {
    console.error("Failed to load services", err);
  }
}

// 🔹 RENDER SERVICES
function renderServices(services) {
  const section = document.querySelector("section.mt-20");

  // group by category
  const grouped = {};

  services.forEach((service) => {
    if (!grouped[service.category]) {
      grouped[service.category] = [];
    }
    grouped[service.category].push(service);
  });

  section.innerHTML = "";

  Object.keys(grouped).forEach((category) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h2 class="text-2xl font-semibold mb-4">${category}</h2>
      <div class="flex gap-6 overflow-x-auto pb-4">
        ${grouped[category]
          .map(
            (s) => `
          <div class="service-card min-w-[300px] bg-white p-5 rounded-xl shadow-sm border cursor-pointer"
            data-name="${s.name}">
            
            <h3 class="text-lg font-semibold">${s.name}</h3>
            <p class="text-sm text-gray-500 mt-1">${s.duration}</p>
            <p class="text-sm text-gray-600 mt-2">${s.description || ""}</p>
            <p class="mt-3 font-medium">₹${s.price}</p>

          </div>
        `,
          )
          .join("")}
      </div>
    `;

    section.appendChild(div);
  });

  attachCardClick();
}

// 🔹 SEARCH
function setupSearch(services) {
  const names = services.map((s) => s.name.toLowerCase());

  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase().trim();

    if (!value) {
      suggestionsBox.classList.add("hidden");
      return;
    }

    const filtered = names.filter((name) => name.includes(value));

    suggestionsBox.innerHTML = filtered.length
      ? filtered
          .map(
            (name) =>
              `<div class="p-2 hover:bg-gray-100 cursor-pointer">${name}</div>`,
          )
          .join("")
      : `<p class="text-gray-500">No results</p>`;

    suggestionsBox.classList.remove("hidden");
  });

  suggestionsBox.addEventListener("click", (e) => {
    if (e.target.innerText) {
      searchInput.value = e.target.innerText;
      suggestionsBox.classList.add("hidden");
    }
  });
}

// 🔹 BOOK BUTTON LOGIC
function attachCardClick() {
  const cards = document.querySelectorAll(".service-card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      // remove existing buttons
      document.querySelectorAll(".book-btn").forEach((btn) => btn.remove());

      const button = document.createElement("button");
      button.innerText = "Book";
      button.className = "book-btn mt-4 bg-black text-white px-4 py-2 rounded";

      // redirect to booking page
      button.addEventListener("click", (e) => {
        e.stopPropagation();
        const serviceName = card.dataset.name;
        window.location.href = `booking.html?service=${encodeURIComponent(
          serviceName,
        )}`;
      });

      card.appendChild(button);
    });
  });
}

// INIT
loadServices();
