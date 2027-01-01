const wrapper = document.querySelector(".slidewrapper");

const menuitems = document.querySelectorAll(".menuitem");

const products = [
    {
        id: 1,
        title: "Air Force",
        price: 3000,
        img: "./images/air.png",
        colors: [
            {
                code: "black",
                img: "./images/air.png",
            },
            {
                code: "darkblue",
                img: "./images/air2.png",
            },
        ],
    },
    {
        id: 2,
        title: "Air Jordan",
        price: 4000,
        img: "./images/jordan.png",
        colors: [
            {
                code: "black",
                img: "./images/jordan.png",
            },
            {
                code: "darkblue",
                img: "./images/jordan2.png",
            },
        ],
    },
    {
        id: 3,
        title: "Blazer",
        price: 2500,
        img: "./images/blazer.png",
        colors: [
            {
                code: "lightgray",
                img: "./images/blazer.png",
            },
            {
                code: "green",
                img: "./images/blazer2.png",
            },
        ],
    },
    {
        id: 4,
        title: "Crater",
        price: 3500,
        img: "./images/crater.png",
        colors: [
            {
                code: "black",
                img: "./images/crater.png",
            },
            {
                code: "lightgray",
                img: "./images/crater2.png",
            },
        ],
    },
    {
        id: 5,
        title: "Hippie",
        price: 2500,
        img: "./images/hippie.png",
        colors: [
            {
                code: "gray",
                img: "./images/hippie.png",
            },
            {
                code: "black",
                img: "./images/hippie2.png",
            },
        ],
    },
];

let choosenProduct = products[0];

const currentProductImg = document.querySelector(".productimg");
const currentProductTitle = document.querySelector(".productTitle");
const currentProductPrice = document.querySelector(".productPrice");
const currentProductColors = document.querySelectorAll(".color");
const currentProductSizes = document.querySelectorAll(".size");

menuitems.forEach((item, index) => {
    item.addEventListener("click", () => {
        //change the current slides
        wrapper.style.transform = `translateX(${-100 * index}vw)`;

        //change the choosen product
        choosenProduct = products[index];

        //change the text of current product
        currentProductTitle.textContent = choosenProduct.title;
        currentProductPrice.textContent = "RS" + choosenProduct.price;
        currentProductImg.src = choosenProduct.colors[0].img;

        //assing new colors
        currentProductColors.forEach((color, index) => {
            color.style.backgroundColor = choosenProduct.colors[index].code;
        });
    });
});

currentProductColors.forEach((color, index) => {
    color.addEventListener("click", () => {
        currentProductImg.src = choosenProduct.colors[index].img;
    });
});

currentProductSizes.forEach((size, index) => {
    size.addEventListener("click", () => {
        currentProductSizes.forEach((size) => {
            size.style.backgroundColor = "white";
            size.style.color = "black";
        });
        size.style.backgroundColor = "black";
        size.style.color = "white";
    });
});

const productButton = document.querySelector(".productButton");
const payment = document.querySelector(".payment");
const closeButton = document.querySelector(".closeButton");

productButton.addEventListener("click", () => {
    payment.style.display = "flex";
});

closeButton.addEventListener("click", () => {
    payment.style.display = "none";
});

function addToCart(id, name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existingProduct = cart.find(item => item.id === id);

  if (existingProduct) {
  existingProduct.quantity += 1;

  // ✅ ALWAYS ensure image is correct
  let product = products.find(p => p.id === id);
  existingProduct.img = product.colors[0].img;
}
 else {
    let product = products.find(p => p.id === id);
    cart.push({
      id: id,
      name: name,
      price: price,
      img: product.colors[0].img,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
  displayCart(); // ✅ ADD THIS LINE

  alert("Item added to cart!");
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let total = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cart-count").innerText = "🛒 " + total;
}

// Run when page loads
updateCartCount();

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cart-items");
  let total = 0;

  container.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    container.innerHTML += `
      <div class="cart-item">
        <div>
          <h3>${item.name}</h3>
          <div>
        <button onclick="changeQuantity(${index}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${index}, 1)">+</button>
        </div>
          <p>₹${item.price} x ${item.quantity}</p>
        </div>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("cart-total").innerText = "Total: ₹" + total;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart();
  updateCartCount();
}

displayCart();
updateCartCount();


function addCurrentProductToCart() {
  addToCart(
    choosenProduct.id,
    choosenProduct.title,
    choosenProduct.price
  );
}

function changeQuantity(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart[index].quantity += change;

  // prevent going below 1
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart();
  updateCartCount();
}

function toggleCart() {
  let popup = document.getElementById("cart-popup");

  if (popup.classList.contains("show")) {
    popup.classList.remove("show");
    setTimeout(() => {
      popup.style.display = "none";
    }, 300);
  } else {
    popup.style.display = "block";
    setTimeout(() => {
      popup.classList.add("show");
    }, 10);
    displayCartPopup();
  }
}

function displayCartPopup() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cart-items-popup");
  let total = 0;

  container.innerHTML = "";

  cart.forEach((item) => {
    total += item.price * item.quantity;

    container.innerHTML += `
  <div class="cart-item">
    <img src="${item.img}" class="cart-img" />
    <div>
      <p>${item.name}</p>
      <small>Qty: ${item.quantity}</small>
    </div>
    <p>₹${item.price * item.quantity}</p>
  </div>
`;
  });

  document.getElementById("cart-total-popup").innerText =
    "Total: ₹" + total;

  if (cart.length === 0) {
  container.innerHTML = "<p>Your cart is empty 🛒</p>";
  document.getElementById("cart-total-popup").innerText = "";
  return;
}
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".fade-in").forEach(el => {
  observer.observe(el);
});