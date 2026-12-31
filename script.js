const looksData = [
  {
    label: "Look 01",
    modelImg: "shopify/look1.jpg",
    items: [
      { id: 101, type: "Outfit", name: "Chic Knit & Denim Set", price: 2499, img: "shopify/top.jpg" },
      { id: 102, type: "Jewellery", name: "Gold Plated Hoop Earrings", price: 599, img: "shopify/jeans.jpg" },
      { id: 103, type: "Handbag", name: "Tan Crossbody Bag", price: 1799, img: "shopify/bag.jpg" },
      { id: 104, type: "Footwear", name: "White Comfort Sneakers", price: 1499, img: "shopify/sneakers.jpg" }
    ]
  },
  {
    label: "Look 02",
    modelImg: "shopify/look2.jpg",
    items: [
      { id: 201, type: "Outfit", name: "Emerald Green 3-Piece Co-ord Set", price: 3499, img: "shopify/3-piece-.jpg" },
      { id: 202, type: "Potali Bag", name: "Embroidered Silk Potali Bag", price: 999, img: "shopify/potli.jpg" },
      { id: 203, type: "Jewellery", name: "Antique Gold Chandbali Jhumka", price: 399, img: "shopify/jhumke2.jpg" },
      { id: 204, type: "Footwear", name: "Tan Block Heel Sandals", price: 1199, img: "shopify/sleeper.jpg" }
    ]
  },
  {
    label: "Look 03",
    modelImg: "shopify/look3.jpg",
    items: [
      { id: 301, type: "Outfit", name: "Stylish Beige Blazer Co-ord Set", price: 5499, img: "shopify/co-ord.jpg" },
      { id: 302, type: "Footwear", name: "Nude Pointed Block Heels", price: 999, img: "shopify/belly.jpg" },
      { id: 303, type: "Handbag", name: "Classic Tan Leather Tote Bag", price: 1799, img: "shopify/bag.jpg" },
      { id: 304, type: "Watch", name: "Branded Tan Strap Watch", price: 1499, img: "shopify/watch.jpg" }
    ]
  },
  {
    label: "Look 04",
    modelImg: "look4.jpg",
    items: [
      { id: 401, type: "Outfit", name: "Stylish Blazer", price: 5499, img: "top-jacket.jpg" },
      { id: 402, type: "Handbag", name: "Classic Tan Leather Tote Bag", price: 1799, img: "bag5.jpg" },
      { id: 403, type: "Pant", name: "Branded Pant", price: 1499, img: "wbelly.jpg" },
      { id: 404, type: "Watch", name: "Branded Tan Strap Watch", price: 1499, img: "shopify/watch.jpg" }
    ]
  },
  {
    label: "Look 05",
    modelImg: "look5.jpg",
    items: [
      { id: 501, type: "Outfit", name: "Ethnic Wear", price: 5499, img: "suits.jpg" },
      { id: 502, type: "Footwear", name: "Nude Pointed Block Heels", price: 999, img: "mojdi.jpg" },
      { id: 503, type: "Jewellery", name: "Jhumki", price: 1799, img: "jhumki.jpg" },
      { id: 504, type: "Jewellery", name: "Chudiya", price: 1499, img: "chudi.jpg" }
    ]
  },
  {
    label: "Look 06",
    modelImg: "look6.jpg",
    items: [
      { id: 601, type: "Outfit", name: "Blazer", price: 5499, img: "jacket.jpg" },
      { id: 602, type: "Footwear", name: "Sneakers", price: 999, img: "shoes.jpg" },
      { id: 603, type: "Outfit", name: "Stylish Pant", price: 1799, img: "pant-.jpg" },
      { id: 604, type: "Accessory", name: "Woggles", price: 1499, img: "chasma.jpg" }
    ]
  },
  {
    label: "Look 07",
    modelImg: "look7.jpg",
    items: [
      { id: 701, type: "Outfit", name: "Stylish Co-ord Set", price: 5499, img: "kaftan.jpg" },
      { id: 702, type: "Footwear", name: "Heels", price: 999, img: "mojdi.jpg" },
      { id: 703, type: "Jewellery", name: "Jhumke", price: 1799, img: "jhumke2.jpg" }
    ]
  }
];

const catalogData = [
  { id: 801, cat: "bag", badge: "Bestseller", name: "Structured Tan Leather Bag", price: 1799, img: "shopify/bag.jpg" },
  { id: 802, cat: "accessory", badge: "Trending", name: "Branded Classic Leather Watch", price: 1499, img: "shopify/watch4.jpg" },
  { id: 803, cat: "accessory", badge: "Festive", name: "Royal Gold Chandbali Earrings", price: 399, img: "shopify/jhumke.jpg" },
  { id: 804, cat: "bag", badge: "Handcrafted", name: "Embroidered Silk Potali Bag", price: 999, img: "shopify/potli.jpg" },
  { id: 805, cat: "outfit", badge: "New", name: "Emerald Green 3-Piece Co-ord", price: 3499, img: "shopify/3-piece-.jpg" },
  { id: 806, cat: "outfit", badge: "Office Chic", name: "Stylish Beige Blazer Set", price: 5499, img: "shopify/co-ord.jpg" },
  { id: 807, cat: "accessory", badge: "Comfort", name: "Nude Pointed Block Heels", price: 999, img: "shopify/belly.jpg" },
  { id: 808, cat: "accessory", badge: "Summer", name: "Tan Block Heel Sandals", price: 1199, img: "shopify/sleeper.jpg" },
  { id: 601, cat: "outfit", badge: "Trending", name: "Blazer", price: 5499, img: "jacket.jpg" },
  { id: 602, cat: "accessory", badge: "Comfort", name: "Sneakers", price: 999, img: "shoes.jpg" },
  { id: 603, cat: "outfit", badge: "New", name: "Stylish Pant", price: 1799, img: "pant-.jpg" },
  { id: 604, cat: "accessory", badge: "Style", name: "Woggles", price: 1499, img: "chasma.jpg" },
  { id: 701, cat: "outfit", badge: "Festive", name: "Stylish Co-ord Set", price: 5499, img: "kaftan.jpg" },
  { id: 702, cat: "accessory", badge: "Ethnic", name: "Heels", price: 999, img: "mojdi.jpg" },
  { id: 703, cat: "accessory", badge: "Festive", name: "Jhumke", price: 1799, img: "jhumke2.jpg" },
  { id: 401, cat: "outfit", badge: "Office Chic", name: "Stylish Blazer", price: 5499, img: "top-jacket.jpg" },
  { id: 402, cat: "bag", badge: "Classic", name: "Classic Tan Leather Tote Bag", price: 1799, img: "bag5.jpg" },
  { id: 403, cat: "outfit", badge: "New", name: "Branded Pant", price: 1499, img: "wbelly.jpg" },
  { id: 404, cat: "accessory", badge: "Trending", name: "Branded Tan Strap Watch", price: 1499, img: "shopify/watch.jpg" }
];
let currentLook = 0;
let cart = JSON.parse(localStorage.getItem("aura_cart")) || [];

function saveCart() {
  localStorage.setItem("aura_cart", JSON.stringify(cart));
}

function renderSTL() {
  const stage = document.getElementById("stlStage");
  const dots = document.getElementById("stlDots");
  const grid = document.getElementById("stlProducts");
  if (!stage || !dots || !grid) return;

  stage.querySelectorAll(".model-slide").forEach(function (el) { el.remove(); });
  dots.innerHTML = "";

  looksData.forEach(function (look, idx) {
    const slide = document.createElement("div");
    slide.className = "model-slide";
    if (idx === currentLook) slide.classList.add("active");
    else if (idx === (currentLook - 1 + looksData.length) % looksData.length) slide.classList.add("prev");
    else slide.classList.add("next");

    const img = document.createElement("img");
    img.src = look.modelImg;
    img.alt = look.label;

    const tag = document.createElement("span");
    tag.className = "look-tag";
    tag.textContent = look.label;

    slide.appendChild(img);
    slide.appendChild(tag);
    slide.onclick = function () { currentLook = idx; renderSTL(); };
    stage.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = idx === currentLook ? "dot-btn active" : "dot-btn";
    dot.onclick = function () { currentLook = idx; renderSTL(); };
    dots.appendChild(dot);
  });

  grid.innerHTML = "";
  looksData[currentLook].items.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "look-item-card";

    const top = document.createElement("div");
    const imgBox = document.createElement("div");
    imgBox.className = "look-item-img";
    const img = document.createElement("img");
    img.src = item.img;
    img.alt = item.name;
    imgBox.appendChild(img);

    const type = document.createElement("div");
    type.className = "item-type";
    type.textContent = item.type;

    const name = document.createElement("div");
    name.className = "item-name";
    name.textContent = item.name;

    const price = document.createElement("div");
    price.className = "item-price";
    price.textContent = "Rs. " + item.price + ".00";

    top.appendChild(imgBox);
    top.appendChild(type);
    top.appendChild(name);
    top.appendChild(price);

    const btn = document.createElement("button");
    btn.className = "btn-cart";
    btn.textContent = "Add to Cart";
    btn.onclick = function () { addById(item.id); };

    card.appendChild(top);
    card.appendChild(btn);
    grid.appendChild(card);
  });
}

function slideLook(dir) {
  currentLook = (currentLook + dir + looksData.length) % looksData.length;
  renderSTL();
}

function renderCatalog(list) {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  grid.innerHTML = "";
  if (list.length === 0) {
    grid.textContent = "No products found.";
    return;
  }

  list.forEach(function (prod) {
    const card = document.createElement("div");
    card.className = "prod-card";

    const top = document.createElement("div");
    const thumb = document.createElement("div");
    thumb.className = "prod-thumb";

    const badge = document.createElement("span");
    badge.className = "badge-pill";
    badge.textContent = prod.badge || "Featured";

    const img = document.createElement("img");
    img.src = prod.img;
    img.alt = prod.name;

    thumb.appendChild(badge);
    thumb.appendChild(img);

    const name = document.createElement("div");
    name.className = "item-name";
    name.textContent = prod.name;

    const price = document.createElement("div");
    price.className = "item-price";
    price.textContent = "Rs. " + prod.price + ".00";

    top.appendChild(thumb);
    top.appendChild(name);
    top.appendChild(price);

    const btn = document.createElement("button");
    btn.className = "btn-cart";
    btn.textContent = "Add to Cart";
    btn.onclick = function () { addById(prod.id); };

    card.appendChild(top);
    card.appendChild(btn);
    grid.appendChild(card);
  });
}

function filterCategory(cat, btn) {
  document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
  btn.classList.add("active");
  if (cat === "all") renderCatalog(catalogData);
  else renderCatalog(catalogData.filter(function (item) { return item.cat === cat; }));
}

function searchProducts() {
  const input = document.getElementById("searchInput");
  if (!input) return;
  const q = input.value.toLowerCase();
  renderCatalog(catalogData.filter(function (item) { return item.name.toLowerCase().indexOf(q) !== -1; }));
}

function findProduct(id) {
  for (let i = 0; i < looksData.length; i++) {
    for (let j = 0; j < looksData[i].items.length; j++) {
      if (looksData[i].items[j].id === id) return looksData[i].items[j];
    }
  }
  for (let k = 0; k < catalogData.length; k++) {
    if (catalogData[k].id === id) return catalogData[k];
  }
  return null;
}

function addById(id) {
  const product = findProduct(id);
  if (!product) return;
  const found = cart.find(function (c) { return c.id === id; });
  if (found) found.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty: 1 });
  saveCart();
  updateCart();
  showToast(product.name + " added to bag!");
}

function changeQty(id, delta) {
  const item = cart.find(function (c) { return c.id === id; });
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(function (c) { return c.id !== id; });
  saveCart();
  updateCart();
}

function updateCart() {
  const badge = document.getElementById("cartBadge");
  const list = document.getElementById("cartList");
  const totalEl = document.getElementById("cartTotal");
  if (!badge || !list || !totalEl) return;

  let totalCount = 0;
  let totalSum = 0;
  cart.forEach(function (i) { totalCount += i.qty; totalSum += i.price * i.qty; });

  badge.textContent = totalCount;
  totalEl.textContent = "Rs. " + totalSum + ".00";
  list.innerHTML = "";

  if (cart.length === 0) {
    const p = document.createElement("p");
    p.style.cssText = "text-align:center; color:#777; margin-top:40px;";
    p.textContent = "Your bag is empty.";
    list.appendChild(p);
    return;
  }

  cart.forEach(function (item) {
    const row = document.createElement("div");
    row.className = "cart-row";

    const img = document.createElement("img");
    img.src = item.img;
    img.alt = item.name;

    const meta = document.createElement("div");
    meta.className = "cart-meta";

    const name = document.createElement("div");
    name.className = "item-name";
    name.textContent = item.name;

    const price = document.createElement("div");
    price.style.cssText = "font-size:13px; color:#666;";
    price.textContent = "Rs. " + item.price + ".00";

    const ctrls = document.createElement("div");
    ctrls.className = "qty-controls";

    const minus = document.createElement("button");
    minus.className = "qty-btn";
    minus.textContent = "-";
    minus.onclick = function () { changeQty(item.id, -1); };

    const qty = document.createElement("span");
    qty.textContent = item.qty;

    const plus = document.createElement("button");
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.onclick = function () { changeQty(item.id, 1); };

    ctrls.appendChild(minus);
    ctrls.appendChild(qty);
    ctrls.appendChild(plus);
    meta.appendChild(name);
    meta.appendChild(price);
    meta.appendChild(ctrls);
    row.appendChild(img);
    row.appendChild(meta);
    list.appendChild(row);
  });
}

function openCart(state) {
  document.getElementById("backdrop").classList.toggle("show", state);
  document.getElementById("cartDrawer").classList.toggle("show", state);
}

function showToast(text) {
  const t = document.getElementById("toast");
  t.textContent = text;
  t.classList.add("show");
  setTimeout(function () { t.classList.remove("show"); }, 2000);
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Please add at least one item to your bag!");
    return;
  }
  alert("Thank you! Your order has been placed successfully.");
  cart = [];
  saveCart();
  updateCart();
  openCart(false);
}

renderSTL();
renderCatalog(catalogData);
updateCart();
