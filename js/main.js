// 手機版漢堡選單
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");

menuToggle.addEventListener("click", () => {
  const isOpen = siteHeader.classList.toggle("is-menu-open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// 主題切換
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
