// 手機版漢堡選單
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");

menuToggle.addEventListener("click", () => {
  const isOpen = siteHeader.classList.toggle("is-menu-open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

const lis = navList.querySelectorAll("a");
lis.forEach((li) => {
  li.addEventListener("click", () => {
    siteHeader.classList.remove("is-menu-open");
    menuToggle.setAttribute("aria-expanded", false);
  });
});

// 主題切換
const html = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") applyTheme("dark");

themeToggle.addEventListener("click", () => {
  const isCurrentlyDark = html.getAttribute("data-theme") === "dark";
  const nextTheme = isCurrentlyDark ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});

function applyTheme(theme) {
  if (theme === "dark") {
    html.setAttribute("data-theme", "dark");
    themeToggle.textContent = "日間模式";
  } else {
    html.removeAttribute("data-theme");
    themeToggle.textContent = "夜間模式";
  }
}

// 菜單資料與篩選
let menuItems = [];
let isMenuLoaded = false;
const menuGrid = document.querySelector(".menu-grid");

async function loadMenu() {
  try {
    menuGrid.innerHTML = /*html*/ `
      <p class="menu-empty">菜單載入中……</p>
    `;
    const response = await fetch("data/menu.json");
    if (!response.ok) {
      throw new Error("菜單資料讀取失敗");
    }
    const data = await response.json();
    menuItems = data;
    isMenuLoaded = true;
    renderMenu(menuItems);
  } catch (error) {
    console.error(error);
    menuGrid.innerHTML = /*html*/ `
      <p class="menu-empty">暫時無法讀取菜單，請重新整理或稍後再試</p>
    `;
  }
}

function renderMenu(items) {
  if (items.length === 0) {
    menuGrid.innerHTML = /*html*/ `
      <p class="menu-empty">找不到符合條件的飲品或甜點</p>
      `;
    return;
  }
  const cardsHtml = items
    .map(
      (item) => /*html*/ `<article class="menu-card">
      <h3>${item.name}</h3>
      <p class="menu-category">分類：${item.category}</p>
      <p class="menu-price">價格：MOP ${item.price}</p>
      <p>${item.description}</p>
      <img
      class="menu-card-image"
      src="${item.image}"
      alt="${item.alt}"
      width="800"
      height="600"
      loading="lazy"
      />
      </article>
    `,
    )
    .join("");
  menuGrid.innerHTML = cardsHtml;
}

loadMenu();

let currentCategory = "全部";
let searchKeyword = "";

function updateMenuView() {
  if (!isMenuLoaded) return;
  const filteredMenuItems = menuItems.filter((item) => {
    const matchesCategory =
      currentCategory === "全部" || item.category === currentCategory;
    const matchesKeyword =
      searchKeyword === "" ||
      item.name.toLowerCase().includes(searchKeyword) ||
      item.description.toLowerCase().includes(searchKeyword);
    return matchesCategory && matchesKeyword;
  });
  renderMenu(filteredMenuItems);
}

const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.querySelector(".search-input");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("is-active");
    });
    btn.classList.add("is-active");
    currentCategory = btn.textContent.trim();
    updateMenuView();
  });
});

searchInput.addEventListener("input", () => {
  searchKeyword = searchInput.value.trim().toLowerCase();
  updateMenuView();
});

// FAQ 手風琴
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const isOpen = btn.closest(".faq-item").classList.toggle("is-open");
    btn.setAttribute("aria-expanded", isOpen);
  });
});

// 預約表單驗證
const bookingForm = document.querySelector(".booking-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const dateInput = document.querySelector("#date");
const guestsInput = document.querySelector("#guests_number");
const formStatus = document.querySelector(".form-status");

function clearErrors() {
  bookingForm.querySelectorAll(".form-group").forEach((fg) => {
    fg.classList.remove("is-invalid");
  });
  bookingForm.querySelectorAll(".form-error").forEach((fe) => {
    fe.textContent = "";
  });
  formStatus.textContent = "";
  formStatus.classList.remove("is-success");
}

function showFieldError(inputEl, message) {
  const group = inputEl.closest(".form-group");
  group.classList.add("is-invalid");
  group.querySelector(".form-error").textContent = message;
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const dateValue = dateInput.value;
  const guestsRaw = guestsInput.value.trim();
  const guestsValue = Number(guestsRaw);

  let isValid = true;
  if (nameValue.length < 2) {
    showFieldError(nameInput, "請輸入至少 2 個字的姓名");
    isValid = false;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailValue === "" || !emailPattern.test(emailValue)) {
    showFieldError(emailInput, "請輸入有效的電子信箱");
    isValid = false;
  }
  if (!dateValue) {
    showFieldError(dateInput, "請選擇預約日期");
    isValid = false;
  }
  if (guestsRaw === "" || guestsValue < 1 || guestsValue > 8) {
    showFieldError(guestsInput, "請輸入 1 到 8 之間的預約人數");
    isValid = false;
  }
  if (!isValid) return;
  formStatus.textContent = `已收到${nameValue}於 ${dateValue}（${guestsValue} 位）的預約申請，我們將於 24 小時內寄出確認信。`;
  formStatus.classList.add("is-success");
  bookingForm.reset();
});
