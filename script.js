const coffeeMenu = document.getElementById('coffeeMenu');
const pastryMenu = document.getElementById('pastryMenu');
const beverageMenu = document.getElementById('beverageMenu');
const drinkMenu = document.getElementById('drinkMenu');
const foodMenu = document.getElementById('foodMenu');

const cartBtn = document.getElementById('cartBtn');
const cart = document.getElementById('cart');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutAnim = document.getElementById('checkoutAnimation');
const buyAllBtn = document.getElementById('buyAllBtn');
const removeAllBtn = document.getElementById('removeAllBtn');

let cartItems = [];

// ☕ 10 Coffee Items
const coffeeItems = [
  { name: 'Espresso', price: 120, img: 'espresso.jpg' },
  { name: 'Latte', price: 120, img: 'latte.jpg' },
  { name: 'Cappuccino', price: 130, img: 'capuccino.jpg' },
  { name: 'Mocha', price: 130, img: 'mocha.jpg' },
  { name: 'Americano', price: 120, img: 'americano.jpg' },
  { name: 'Caramel Macchiato', price: 140, img: 'Macciatto.jpg' },
  { name: 'Iced Coffee', price: 130, img: 'iced.jpg' },
  { name: 'Flat White', price: 100, img: 'flat.jpg' },
  { name: 'Affogato', price: 150, img: 'affogato.jpg' },
  { name: 'Cold Brew', price: 130, img: 'cold.jpg' }
];

// 🥐 10 Pastry Items
const pastryItems = [
  { name: 'Croissant', price: 80, img: 'https://images.unsplash.com/photo-1605475128023-9fbbfcf79b05' },
  { name: 'Cinnamon Roll', price: 95, img: 'https://images.unsplash.com/photo-1606851093082-43d0dca7a1b5' },
  { name: 'Blueberry Muffin', price: 90, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff' },
  { name: 'Banana Bread', price: 100, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587' },
  { name: 'Chocolate Donut', price: 85, img: 'https://images.unsplash.com/photo-1565958011705-44e211f59e6e' },
  { name: 'Apple Pie', price: 120, img: 'https://images.unsplash.com/photo-1603028751118-2ee76c168cd3' },
  { name: 'Cheesecake', price: 150, img: 'https://images.unsplash.com/photo-1505253216365-41b53e1f8c2b' },
  { name: 'Macarons', price: 110, img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e' },
  { name: 'Chocolate Chip Cookie', price: 70, img: 'https://images.unsplash.com/photo-1617196036595-8b3e118a0d57' },
  { name: 'Strawberry Tart', price: 130, img: 'https://images.unsplash.com/photo-1565958011705-44e211f59e6e' }
];

const drinkItems = [
  { name: 'Mango Smoothie', price: 130, img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699' },
  { name: 'Strawberry Smoothie', price: 130, img: 'https://images.unsplash.com/photo-1620917669749-d576efefb9df' },
  { name: 'Avocado Shake', price: 140, img: 'https://images.unsplash.com/photo-1589307004802-6c94a46d43c9' },
  { name: 'Fresh Lemonade', price: 100, img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699' },
  { name: 'Buko Juice', price: 90, img: 'https://images.unsplash.com/photo-1570197571499-166b36435e9f' },
  { name: 'Pineapple Juice', price: 100, img: 'https://images.unsplash.com/photo-1590080875831-6bba0d9b6b07' },
  { name: 'Orange Juice', price: 110, img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699' },
  { name: 'Watermelon Cooler', price: 120, img: 'https://images.unsplash.com/photo-1565958011705-44e211f59e6e' },
  { name: 'Cucumber Lemonade', price: 110, img: 'https://images.unsplash.com/photo-1542444459-db131ff8c9cf' },
  { name: 'Iced Tea', price: 90, img: 'https://images.unsplash.com/photo-1581349488560-3c8b3f5cf38d' }
];

const foodItems = [
  { name: 'Club Sandwich', price: 180, img: 'https://images.unsplash.com/photo-1565958011705-44e211f59e6e' },
  { name: 'Carbonara', price: 200, img: 'https://images.unsplash.com/photo-1625944230944-cd6e29858d64' },
  { name: 'Tuna Sandwich', price: 150, img: 'https://images.unsplash.com/photo-1604909053273-1a3b16c45140' },
  { name: 'Chicken Alfredo', price: 220, img: 'https://images.unsplash.com/photo-1625944230944-cd6e29858d64' },
  { name: 'Beef Tapa Rice Meal', price: 230, img: 'https://images.unsplash.com/photo-1572441710534-680c473b46a6' },
  { name: 'Pancake Stack', price: 150, img: 'https://images.unsplash.com/photo-1605475128023-9fbbfcf79b05' },
  { name: 'Tapsilog', price: 200, img: 'https://images.unsplash.com/photo-1572441710534-680c473b46a6' },
  { name: 'Chicken Salad', price: 160, img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2' },
  { name: 'Grilled Cheese', price: 130, img: 'https://images.unsplash.com/photo-1581349488560-3c8b3f5cf38d' },
  { name: 'Egg and Bacon Meal', price: 190, img: 'https://images.unsplash.com/photo-1605475128023-9fbbfcf79b05' }
];

// Render Menus
function renderMenu(items, container) {
  items.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="card-content">
        <h3>${item.name}</h3>
        <div class="price">₱${item.price.toFixed(2)}</div>
        <button>Add to Cart</button>
      </div>`;
    container.appendChild(card);

    card.querySelector('button').addEventListener('click', () => {
      addToCart(item);
      flyToCart(card.querySelector('img'));
    });
  });
}

// Add to Cart
function addToCart(item) {
  cartItems.push(item);
  updateCart();
  showToast(`${item.name} added to cart`);
}

// Update Cart Display
function updateCart() {
  cartItemsContainer.innerHTML = '';
  let total = 0;

  cartItems.forEach((item, index) => {
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="info">
        <h4>${item.name}</h4>
        <p>₱${item.price.toFixed(2)}</p>
      </div>
      <button class="remove-btn">✖</button>
    `;
    div.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(index));
    cartItemsContainer.appendChild(div);
    total += item.price;
  });

  cartCount.textContent = cartItems.length;
}

// Remove Item
function removeFromCart(index) {
  cartItems.splice(index, 1);
  updateCart();
  showToast("Item removed");
}

// Remove All Items
removeAllBtn.addEventListener('click', () => {
  if (cartItems.length === 0) return showToast('Your cart is already empty!');
  if (confirm('Remove all items from cart?')) {
    cartItems = [];
    updateCart();
    showToast('All items removed');
  }
});

// Fly-to-Cart Animation
function flyToCart(imageElement) {
  const cartIcon = cartBtn.getBoundingClientRect();
  const imgRect = imageElement.getBoundingClientRect();

  const clone = imageElement.cloneNode(true);
  clone.style.position = 'fixed';
  clone.style.left = imgRect.left + 'px';
  clone.style.top = imgRect.top + 'px';
  clone.style.width = imgRect.width + 'px';
  clone.style.height = imgRect.height + 'px';
  clone.style.transition = 'all 0.8s ease';
  clone.style.zIndex = 1000;
  clone.style.borderRadius = '50%';
  document.body.appendChild(clone);

  requestAnimationFrame(() => {
    clone.style.left = cartIcon.left + 'px';
    clone.style.top = cartIcon.top + 'px';
    clone.style.width = '30px';
    clone.style.height = '30px';
    clone.style.opacity = '0.3';
  });

  setTimeout(() => clone.remove(), 800);
}

// Toast Notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 2000);
  setTimeout(() => toast.remove(), 2500);
}

// Toggle Cart
cartBtn.onclick = () => {
  cart.style.display = cart.style.display === 'flex' ? 'none' : 'flex';
};

// Checkout Flow
buyAllBtn.onclick = () => {
  if (cartItems.length === 0) return showToast('Cart is empty!');
  renderCheckoutSummary();
  checkoutModal.style.display = 'flex';
};

function renderCheckoutSummary() {
  const summaryContainer = document.getElementById('summaryItems');
  const summaryTotal = document.getElementById('summaryTotal');
  summaryContainer.innerHTML = '';
  let total = 0;

  cartItems.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('summary-item');
    div.innerHTML = `<span>${item.name}</span><span>₱${item.price.toFixed(2)}</span>`;
    summaryContainer.appendChild(div);
    total += item.price;
  });

  summaryTotal.textContent = `Total: ₱${total.toFixed(2)}`;
}

checkoutForm.onsubmit = e => {
  e.preventDefault();
  checkoutAnim.style.display = 'block';
  setTimeout(() => {
    checkoutAnim.style.display = 'none';
    checkoutModal.style.display = 'none';
    cartItems = [];
    updateCart();
    showToast('Purchase successful!');
  }, 2000);
};

checkoutModal.onclick = e => {
  if (e.target === checkoutModal) checkoutModal.style.display = 'none';
};

// On Load Animation for About Section
document.addEventListener("DOMContentLoaded", () => {
  const aboutSection = document.querySelector(".about-container");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) aboutSection.classList.add("visible");
    });
  });
  observer.observe(aboutSection);
});

// Render Both Menus
renderMenu(coffeeItems, coffeeMenu);
renderMenu(pastryItems, pastryMenu);
renderMenu(beverageItems, beverageMenu);
renderMenu(drinkItems, drinkMenu);
renderMenu(foodItems, foodMenu);

// Search Filter
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  document.querySelectorAll('.card').forEach(card => {
    const name = card.querySelector('h3').textContent.toLowerCase();
    card.style.display = name.includes(query) ? 'block' : 'none';
  });
});

// Minimize Cart
const minimizeBtn = document.getElementById('minimizeCart');
let minimized = false;

minimizeBtn.addEventListener('click', () => {
  const cartItems = document.getElementById('cartItems');
  const cartButtons = document.querySelector('.cart-buttons');
  minimized = !minimized;
  cartItems.style.display = minimized ? 'none' : 'block';
  cartButtons.style.display = minimized ? 'none' : 'flex';
  minimizeBtn.textContent = minimized ? '+' : '–';
});

// Mini Cart Popup
function showMiniCart() {
  const miniCart = document.getElementById('miniCart');
  miniCart.classList.add('show');
  setTimeout(() => miniCart.classList.remove('show'), 2000);
}

const originalAddToCart = addToCart;
addToCart = function(item) {
  originalAddToCart(item);
  showMiniCart();
};

// Filter Buttons
const filterButtons = document.querySelectorAll('.filter-btn');
let activeFilter = 'all';

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

function applyFilters() {
  const query = searchInput.value.toLowerCase();
  document.querySelectorAll('.card').forEach(card => {
    const name = card.querySelector('h3').textContent.toLowerCase();
    const section = card.closest('.menu').id.includes('coffee') ? 'coffee' : 'pastry';
    const show = (activeFilter === 'all' || activeFilter === section) && name.includes(query);
    card.style.display = show ? 'block' : 'none';
  });
}

searchInput.addEventListener('input', applyFilters);

// Fade-in Animation
const fadeElements = document.querySelectorAll('.menu .card, .featured, .about-container');
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
});
fadeElements.forEach(el => fadeObserver.observe(el));

// Scroll to Menu
const orderNowBtn = document.getElementById('orderNowBtn');
orderNowBtn.addEventListener('click', () => {
  document.getElementById('coffeeMenu').scrollIntoView({ behavior: 'smooth' });
});

// Rewards Popup
const rewardsPopup = document.getElementById('rewardsPopup');
const closeReward = document.getElementById('closeReward');
const joinRewardBtn = document.getElementById('joinRewardBtn');

setTimeout(() => rewardsPopup.classList.add('active'), 5000);
closeReward.addEventListener('click', () => rewardsPopup.classList.remove('active'));
joinRewardBtn.addEventListener('click', () => {
  joinRewardBtn.textContent = "🎉 You're In!";
  joinRewardBtn.disabled = true;
  joinRewardBtn.style.background = "gray";
  setTimeout(() => rewardsPopup.classList.remove('active'), 1500);
});

// Try It Button Highlight
const tryItBtn = document.getElementById('tryItBtn');
tryItBtn.addEventListener('click', () => {
  const coffeeMenu = document.getElementById('coffeeMenu');
  coffeeMenu.scrollIntoView({ behavior: 'smooth' });

  setTimeout(() => {
    const featuredItem = [...coffeeMenu.querySelectorAll('.card')]
      .find(item => item.querySelector('h3')?.textContent.includes('Bai Brew'));
    if (featuredItem) {
      featuredItem.classList.add('highlight-item');
      setTimeout(() => featuredItem.classList.remove('highlight-item'), 1500);
    }
  }, 800);
});
