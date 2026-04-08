/* =============================================
   STARBUCKS NUTRITION CALCULATOR
   JavaScript — app.js
   By Dipendra | starbucksnutritioncalculator.org
   ============================================= */

"use strict";

// =============================================
// 1. STARBUCKS MENU DATA
// =============================================

const menuData = [
  // HOT DRINKS
  { id:1, name:"Caffe Americano", cal:15, protein:1, carbs:3, fat:0, sugar:0, category:"hot" },
  { id:2, name:"Caffe Latte (Grande)", cal:190, protein:13, carbs:19, fat:7, sugar:18, category:"hot" },
  { id:3, name:"Cappuccino (Grande)", cal:120, protein:8, carbs:12, fat:4, sugar:10, category:"hot" },
  { id:4, name:"Flat White (Grande)", cal:220, protein:14, carbs:21, fat:9, sugar:19, category:"hot" },
  { id:5, name:"Caramel Macchiato (Grande)", cal:250, protein:10, carbs:37, fat:7, sugar:33, category:"hot" },
  { id:6, name:"Pumpkin Spice Latte", cal:380, protein:14, carbs:52, fat:13, sugar:50, category:"hot" },
  { id:7, name:"Cinnamon Dolce Latte", cal:340, protein:12, carbs:52, fat:8, sugar:47, category:"hot" },
  { id:8, name:"White Chocolate Mocha", cal:430, protein:15, carbs:61, fat:14, sugar:59, category:"hot" },

  // COLD DRINKS
  { id:9, name:"Iced Americano", cal:15, protein:1, carbs:3, fat:0, sugar:0, category:"cold" },
  { id:10, name:"Iced Caffe Latte", cal:130, protein:8, carbs:13, fat:4, sugar:12, category:"cold" },
  { id:11, name:"Iced Caramel Macchiato", cal:250, protein:10, carbs:37, fat:7, sugar:33, category:"cold" },
  { id:12, name:"Cold Brew (Grande)", cal:5, protein:0, carbs:0, fat:0, sugar:0, category:"cold" },
  { id:13, name:"Nitro Cold Brew", cal:5, protein:0, carbs:0, fat:0, sugar:0, category:"cold" },
  { id:14, name:"Iced White Mocha", cal:420, protein:11, carbs:59, fat:16, sugar:55, category:"cold" },
  { id:15, name:"Shaken Espresso (Oat)", cal:200, protein:3, carbs:31, fat:5, sugar:23, category:"cold" },

  // FRAPPUCCINOS
  { id:16, name:"Caramel Frappuccino (Grande)", cal:410, protein:5, carbs:66, fat:15, sugar:62, category:"frapp" },
  { id:17, name:"Mocha Frappuccino (Grande)", cal:400, protein:5, carbs:61, fat:15, sugar:57, category:"frapp" },
  { id:18, name:"Vanilla Bean Frappuccino", cal:400, protein:6, carbs:64, fat:14, sugar:62, category:"frapp" },
  { id:19, name:"Java Chip Frappuccino", cal:470, protein:6, carbs:70, fat:20, sugar:65, category:"frapp" },
  { id:20, name:"Strawberry Acai Refresher", cal:90, protein:0, carbs:23, fat:0, sugar:19, category:"frapp" },

  // MILK OPTIONS
  { id:21, name:"Whole Milk (add)", cal:60, protein:3, carbs:5, fat:3, sugar:5, category:"milk" },
  { id:22, name:"Oat Milk (add)", cal:70, protein:1, carbs:10, fat:2, sugar:4, category:"milk" },
  { id:23, name:"Almond Milk (add)", cal:30, protein:1, carbs:3, fat:2, sugar:2, category:"milk" },
  { id:24, name:"Soy Milk (add)", cal:50, protein:3, carbs:5, fat:2, sugar:4, category:"milk" },
  { id:25, name:"Coconut Milk (add)", cal:50, protein:0, carbs:7, fat:2, sugar:6, category:"milk" },

  // SYRUPS & TOPPINGS
  { id:26, name:"Vanilla Syrup (1 pump)", cal:20, protein:0, carbs:5, fat:0, sugar:5, category:"syrup" },
  { id:27, name:"Caramel Syrup (1 pump)", cal:20, protein:0, carbs:5, fat:0, sugar:5, category:"syrup" },
  { id:28, name:"Hazelnut Syrup (1 pump)", cal:20, protein:0, carbs:5, fat:0, sugar:5, category:"syrup" },
  { id:29, name:"Whipped Cream", cal:70, protein:1, carbs:1, fat:7, sugar:0, category:"syrup" },
  { id:30, name:"Caramel Drizzle", cal:15, protein:0, carbs:3, fat:0, sugar:3, category:"syrup" },
  { id:31, name:"Cinnamon Powder", cal:5, protein:0, carbs:1, fat:0, sugar:0, category:"syrup" },

  // FOOD ITEMS
  { id:32, name:"Butter Croissant", cal:260, protein:5, carbs:31, fat:14, sugar:6, category:"food" },
  { id:33, name:"Chocolate Croissant", cal:370, protein:7, carbs:44, fat:19, sugar:15, category:"food" },
  { id:34, name:"Spinach Feta Wrap", cal:290, protein:20, carbs:34, fat:10, sugar:4, category:"food" },
  { id:35, name:"Turkey Sandwich", cal:470, protein:30, carbs:55, fat:14, sugar:6, category:"food" },
  { id:36, name:"Overnight Oats", cal:330, protein:11, carbs:55, fat:7, sugar:28, category:"food" },
  { id:37, name:"Banana", cal:90, protein:1, carbs:23, fat:0, sugar:12, category:"food" },
  { id:38, name:"Marshmallow Dream Bar", cal:210, protein:1, carbs:35, fat:8, sugar:23, category:"food" },

  // ADD-ONS
  { id:39, name:"Espresso Shot (add)", cal:5, protein:0, carbs:1, fat:0, sugar:0, category:"addon" },
  { id:40, name:"Ice (no calories)", cal:0, protein:0, carbs:0, fat:0, sugar:0, category:"addon" },
  { id:41, name:"Protein Powder (add)", cal:30, protein:8, carbs:2, fat:0, sugar:0, category:"addon" },
  { id:42, name:"Vanilla Sweet Cream", cal:110, protein:1, carbs:9, fat:8, sugar:9, category:"addon" },
];

// =============================================
// 2. STATE
// =============================================

let cart = {}; // { itemId: quantity }
let currentFilter = "all";
let currentSearch = "";

// =============================================
// 3. RENDER ITEMS LIST
// =============================================

function getFilteredItems() {
  return menuData.filter(item => {
    const matchCat = currentFilter === "all" || item.category === currentFilter;
    const matchSearch = item.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCat && matchSearch;
  });
}

function renderItems() {
  const list = document.getElementById("itemsList");
  const items = getFilteredItems();
  if (!list) return;

  list.innerHTML = "";

  if (items.length === 0) {
    list.innerHTML = `<p class="empty-msg">No items found. Try a different search or category.</p>`;
    return;
  }

  items.forEach(item => {
    const qty = cart[item.id] || 0;
    const row = document.createElement("div");
    row.className = "item-row";
    row.innerHTML = `
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-kcal">${item.cal} kcal &nbsp;·&nbsp; P: ${item.protein}g &nbsp;·&nbsp; C: ${item.carbs}g &nbsp;·&nbsp; F: ${item.fat}g</div>
      </div>
      <div class="item-controls">
        <button class="qty-btn minus-btn" data-id="${item.id}" ${qty === 0 ? "disabled style='opacity:0.3'" : ""}>−</button>
        <span class="qty-num">${qty}</span>
        <button class="qty-btn plus-btn" data-id="${item.id}">+</button>
      </div>
    `;
    list.appendChild(row);
  });

  // Event listeners for buttons
  list.querySelectorAll(".plus-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      cart[id] = (cart[id] || 0) + 1;
      renderItems();
      updateNutrition();
    });
  });

  list.querySelectorAll(".minus-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      if (cart[id] > 0) {
        cart[id]--;
        if (cart[id] === 0) delete cart[id];
      }
      renderItems();
      updateNutrition();
    });
  });
}

// =============================================
// 4. UPDATE NUTRITION PANEL
// =============================================

function updateNutrition() {
  let totals = { cal: 0, protein: 0, carbs: 0, fat: 0, sugar: 0 };

  Object.entries(cart).forEach(([id, qty]) => {
    const item = menuData.find(i => i.id === parseInt(id));
    if (item) {
      totals.cal     += item.cal     * qty;
      totals.protein += item.protein * qty;
      totals.carbs   += item.carbs   * qty;
      totals.fat     += item.fat     * qty;
      totals.sugar   += item.sugar   * qty;
    }
  });

  // Update numbers
  document.getElementById("totalCalories").textContent = totals.cal;
  document.getElementById("proteinVal").textContent    = totals.protein + "g";
  document.getElementById("carbsVal").textContent      = totals.carbs   + "g";
  document.getElementById("fatVal").textContent        = totals.fat     + "g";
  document.getElementById("sugarVal").textContent      = totals.sugar   + "g";

  // Update bars (max ref values)
  const maxP = 60, maxC = 300, maxF = 80, maxS = 100;
  setBar("proteinBar", totals.protein, maxP);
  setBar("carbsBar",   totals.carbs,   maxC);
  setBar("fatBar",     totals.fat,     maxF);
  setBar("sugarBar",   totals.sugar,   maxS);

  // Update selected items list
  renderSelectedItems(totals);
}

function setBar(id, val, max) {
  const bar = document.getElementById(id);
  if (bar) {
    const pct = Math.min((val / max) * 100, 100);
    bar.style.width = pct + "%";
  }
}

function renderSelectedItems(totals) {
  const container = document.getElementById("selectedItems");
  if (!container) return;

  const cartEntries = Object.entries(cart);
  if (cartEntries.length === 0) {
    container.innerHTML = `<p class="empty-msg">Add items from the left panel to start tracking 👆</p>`;
    return;
  }

  container.innerHTML = "";
  cartEntries.forEach(([id, qty]) => {
    const item = menuData.find(i => i.id === parseInt(id));
    if (!item) return;
    const row = document.createElement("div");
    row.className = "selected-item-row";
    row.innerHTML = `
      <span>${item.name} ×${qty}</span>
      <span>${item.cal * qty} kcal</span>
    `;
    container.appendChild(row);
  });
}

// =============================================
// 5. SEARCH & FILTER
// =============================================

document.addEventListener("DOMContentLoaded", function () {

  renderItems();

  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderItems();
    });
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", (e) => {
      currentFilter = e.target.value;
      renderItems();
    });
  }

  // Clear all
  const clearBtn = document.getElementById("clearAll");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart = {};
      renderItems();
      updateNutrition();
    });
  }

  // =============================================
  // 6. SAVE MEAL
  // =============================================

  const saveMealBtn = document.getElementById("saveMeal");
  if (saveMealBtn) {
    saveMealBtn.addEventListener("click", () => {
      if (Object.keys(cart).length === 0) {
        showStatus("⚠️ Add items first!", "#EF4444");
        return;
      }
      try {
        localStorage.setItem("sbCalcCart", JSON.stringify(cart));
        showStatus("✅ Meal saved!", "#4CAF50");
      } catch(e) {
        showStatus("✅ Meal saved (session)!", "#4CAF50");
      }
    });
  }

  // Load saved meal
  try {
    const saved = localStorage.getItem("sbCalcCart");
    if (saved) {
      cart = JSON.parse(saved);
      renderItems();
      updateNutrition();
    }
  } catch(e) {}

  // =============================================
  // 7. SHARE RESULT
  // =============================================

  const shareBtn = document.getElementById("shareResult");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const url = window.location.href;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => showStatus("🔗 Link copied!", "#3B82F6"));
      } else {
        showStatus("🔗 " + url, "#3B82F6");
      }
    });
  }

  // =============================================
  // 8. DOWNLOAD PDF (Simple Print)
  // =============================================

  const pdfBtn = document.getElementById("downloadPDF");
  if (pdfBtn) {
    pdfBtn.addEventListener("click", () => {
      if (Object.keys(cart).length === 0) {
        showStatus("⚠️ Add items first!", "#EF4444");
        return;
      }

      let content = "STARBUCKS NUTRITION SUMMARY\nstarbucksnutritioncalculator.org\nBuilt by Dipendra\n";
      content += "─".repeat(40) + "\n\n";
      content += "SELECTED ITEMS:\n";

      Object.entries(cart).forEach(([id, qty]) => {
        const item = menuData.find(i => i.id === parseInt(id));
        if (item) content += `• ${item.name} ×${qty} = ${item.cal * qty} kcal\n`;
      });

      const totals = getTotals();
      content += "\n" + "─".repeat(40) + "\n";
      content += `TOTAL CALORIES: ${totals.cal} kcal\n`;
      content += `PROTEIN:        ${totals.protein}g\n`;
      content += `CARBS:          ${totals.carbs}g\n`;
      content += `FAT:            ${totals.fat}g\n`;
      content += `SUGAR:          ${totals.sugar}g\n\n`;
      content += "Generated: " + new Date().toLocaleString() + "\n";

      const blob = new Blob([content], { type: "text/plain" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "starbucks-nutrition-summary.txt";
      link.click();
      showStatus("⬇ Summary downloaded!", "#4CAF50");
    });
  }

  function getTotals() {
    let totals = { cal: 0, protein: 0, carbs: 0, fat: 0, sugar: 0 };
    Object.entries(cart).forEach(([id, qty]) => {
      const item = menuData.find(i => i.id === parseInt(id));
      if (item) {
        totals.cal     += item.cal     * qty;
        totals.protein += item.protein * qty;
        totals.carbs   += item.carbs   * qty;
        totals.fat     += item.fat     * qty;
        totals.sugar   += item.sugar   * qty;
      }
    });
    return totals;
  }

  function showStatus(msg, color) {
    const el = document.getElementById("saveStatus");
    if (el) {
      el.textContent = msg;
      el.style.color = color;
      setTimeout(() => { el.textContent = ""; }, 3000);
    }
  }

  // =============================================
  // 9. HEADER SCROLL EFFECT
  // =============================================

  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (header) {
      if (window.scrollY > 20) {
        header.style.boxShadow = "0 4px 24px rgba(0,0,0,0.12)";
      } else {
        header.style.boxShadow = "none";
      }
    }
  });

  // =============================================
  // 10. HAMBURGER MENU
  // =============================================

  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  // =============================================
  // 11. FAQ ACCORDION
  // =============================================

  window.toggleFAQ = function(el) {
    const answer = el.nextElementSibling;
    const span = el.querySelector("span");
    const isOpen = answer.classList.contains("open");

    document.querySelectorAll(".faq-a.open").forEach(a => {
      a.classList.remove("open");
      a.previousElementSibling.classList.remove("open");
      a.previousElementSibling.querySelector("span").textContent = "+";
    });

    if (!isOpen) {
      answer.classList.add("open");
      el.classList.add("open");
      if (span) span.textContent = "−";
    }
  };

  // =============================================
  // 12. DARK MODE TOGGLE
  // =============================================

  const darkToggle = document.getElementById("darkToggle");
  let isDark = false;

  // Load preference
  try {
    isDark = localStorage.getItem("sbCalcDark") === "true";
  } catch(e) {}

  applyDark(isDark);

  if (darkToggle) {
    darkToggle.addEventListener("click", () => {
      isDark = !isDark;
      applyDark(isDark);
      try { localStorage.setItem("sbCalcDark", isDark); } catch(e) {}
    });
  }

  function applyDark(dark) {
    document.documentElement.setAttribute("data-dark", dark ? "true" : "false");
    if (darkToggle) darkToggle.textContent = dark ? "☀️" : "🌙";
  }

  // =============================================
  // 13. THEME SWITCHER
  // =============================================

  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themePanel     = document.getElementById("themePanel");
  const themeOpts      = document.querySelectorAll(".theme-opt");
  const downloadBtn    = document.getElementById("downloadBtn");

  let currentTheme = "flame";

  // Load saved theme
  try {
    const saved = localStorage.getItem("sbCalcTheme");
    if (saved) {
      currentTheme = saved;
      document.documentElement.setAttribute("data-theme", currentTheme);
      themeOpts.forEach(o => {
        o.classList.toggle("active", o.dataset.theme === currentTheme);
      });
    }
  } catch(e) {}

  if (themeToggleBtn && themePanel) {
    themeToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      themePanel.classList.toggle("open");
    });
    document.addEventListener("click", () => themePanel.classList.remove("open"));
    themePanel.addEventListener("click", (e) => e.stopPropagation());
  }

  themeOpts.forEach(opt => {
    opt.addEventListener("click", () => {
      currentTheme = opt.dataset.theme;
      document.documentElement.setAttribute("data-theme", currentTheme);
      themeOpts.forEach(o => o.classList.remove("active"));
      opt.classList.add("active");
      try { localStorage.setItem("sbCalcTheme", currentTheme); } catch(e) {}
    });
  });

  // =============================================
  // 14. DOWNLOAD THEME
  // =============================================

  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      // Create a complete downloadable HTML snapshot
      const theme = document.documentElement.getAttribute("data-theme") || "flame";
      const dark = document.documentElement.getAttribute("data-dark") === "true";
      const htmlContent = `<!DOCTYPE html>
<html lang="en" data-theme="${theme}" data-dark="${dark}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Starbucks Nutrition Calculator — ${theme.charAt(0).toUpperCase() + theme.slice(1)} Theme</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<!-- Open index.html in a browser with this theme applied -->
<!-- Theme: ${theme} | Dark: ${dark} -->
<!-- Copy the full index.html and open with this data-theme and data-dark setting -->
<div style="font-family:sans-serif;padding:60px;text-align:center;max-width:600px;margin:0 auto;">
  <h1 style="color:#FF4500">✅ Theme Downloaded!</h1>
  <p style="color:#666;margin-top:20px">Theme: <strong>${theme}</strong> | Dark Mode: <strong>${dark}</strong></p>
  <p style="color:#666;margin-top:12px">Open the full <strong>index.html</strong> file in your browser and apply these settings to use this theme on your live website.</p>
  <p style="margin-top:24px;color:#999">Built by Dipendra | starbucksnutritioncalculator.org</p>
</div>
</body></html>`;

      const blob = new Blob([htmlContent], { type: "text/html" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `starbucks-calc-theme-${theme}.html`;
      a.click();
    });
  }

  // =============================================
  // 15. BACK TO TOP
  // =============================================

  const backTop = document.getElementById("backTop");
  if (backTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) backTop.classList.add("show");
      else backTop.classList.remove("show");
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // =============================================
  // 16. SMOOTH SCROLL CTA
  // =============================================

  document.querySelectorAll('a[href="#calculator"]').forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById("calculator");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // =============================================
  // 17. ANIMATE ON SCROLL (simple intersection)
  // =============================================

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".step-card, .benefit-card, .cat-card, .blog-card, .review-card").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });

});
