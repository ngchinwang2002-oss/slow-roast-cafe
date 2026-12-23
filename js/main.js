// 手機版漢堡選單
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");

menuToggle.addEventListener("click", () => {
  const isOpen = siteHeader.classList.toggle("is-menu-open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// 主題切換
const html = document.querySelector("html");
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
const menuItems = [
  {
    id: 1,
    name: "耶加雪菲・日曬",
    category: "手沖單品",
    price: 52,
    description: "白花香氣、柑橘與微甜水蜜桃尾韻，口感輕盈明亮。",
    image: "assets/images/menu-pourover-3.jpg",
    alt: "耶加雪菲",
  },
  {
    id: 2,
    name: "哥斯大黎加・蜜處理",
    category: "手沖單品",
    price: 56,
    description: "焦糖、烤杏仁與熟蘋果甜感，冷熱飲皆圓潤滑順。",
    image: "assets/images/menu-pourover-4.jpg",
    alt: "哥斯大黎加",
  },
  {
    id: 3,
    name: "慢焙拿鐵",
    category: "義式咖啡",
    price: 45,
    description: "自家中深焙配方豆搭配香醇鮮奶，帶黑巧克力與堅果尾韻。",
    image: "assets/images/menu-latte-3.jpg",
    alt: "拿鐵",
  },
  {
    id: 4,
    name: "西西里檸檬美式",
    category: "義式咖啡",
    price: 48,
    description: "現榨黃檸檬與濃縮咖啡完美融合，清爽解膩的午後首選。",
    image: "assets/images/menu-latte-4.jpg",
    alt: "美式",
  },
  {
    id: 5,
    name: "經典大人味提拉米蘇",
    category: "手作甜點",
    price: 58,
    description: "手指餅乾浸透現萃義式濃縮，拌入微醺咖啡酒與馬斯卡彭。",
    image: "assets/images/menu-tiramisu-3.jpg",
    alt: "提拉米蘇",
  },
  {
    id: 6,
    name: "焦糖海鹽巴斯克",
    category: "手作甜點",
    price: 54,
    description: "外層微焦香氣搭配半熟滑順內餡，微鹹尾韻襯托咖啡甜度。",
    image: "assets/images/menu-tiramisu-4.jpg",
    alt: "巴斯克",
  },
];
const menuGrid = document.querySelector(".menu-grid");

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

renderMenu(menuItems);

let currentCategory = "全部";
let searchKeyword = "";

function updateMenuView() {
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
