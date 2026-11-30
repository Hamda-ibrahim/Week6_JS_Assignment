/* ============================================================
   Week 6 — Product Catalog + Cart
   ------------------------------------------------------------
   Three concepts, nothing more:
     • The DOM   — select elements, then change the page
     • Callbacks — handing a function to another function
     • .map() & .filter()  — build cards, then narrow the list
   ============================================================ */


// The product data — each product is a simple object.
const products = [
  {
    name: "T-Shirt",
    price: 25,
    onSale: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop"
  },
  {
    name: "Hoodie",
    price: 60,
    onSale: false,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop"
  },
  {
    name: "Sneakers",
    price: 80,
    onSale: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
  },
  {
    name: "Cap",
    price: 15,
    onSale: false,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop"
  },
  {
    name: "Backpack",
    price: 45,
    onSale: true,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"
  },
  {
    name: "Water Bottle",
    price: 12,
    onSale: false,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop"
  }
];


/* ------------------------------------------------------------
   Task 1 ✅ — Select the elements once (the DOM) - DONE!
   ------------------------------------------------------------ */

const productList = document.querySelector("#product-list");
const filters     = document.querySelector("#filters");
const btnAll      = document.querySelector("#btn-all");
const btnSale     = document.querySelector("#btn-sale");
const cartCount   = document.querySelector("#cart-count");
const cartItems   = document.querySelector("#cart-items");
const btn_30   = document.querySelector("#btn-under30");
const btnClear   = document.querySelector("#btn-clear");
const totalCount   = document.querySelector("#total-count");


// The cart starts empty. We only ever add to it.
let cart = [];


/* ------------------------------------------------------------
   Task 2 ✍️ — productsToHTML(list)   [ .map() ]

   Turn the array of products into one big HTML string.
   Each card has an "Add to Cart" button that remembers its
   product name in data-name.

   Use this HTML inside the productsToHTML function:

    <div class="card">
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p class="price">$${product.price}</p>
      <button class="add-btn" data-name="${product.name}">Add to Cart 🛒</button>
    </div>
   ------------------------------------------------------------ */

function productsToHTML(list) {
  // .map() each product to a card string, then .join("") them
  // into ONE string and return it.
  return list.map((product) => `
    <div class="card">
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p class="price">$${product.price}</p>
      <button class="add-btn" data-name="${product.name}">Add to Cart 🛒</button>
    </div>
  `).join("")
}

productList.innerHTML = productsToHTML(products)
console.log(productsToHTML(products))


/* ------------------------------------------------------------
   Task 3 ✍️ — Filter buttons   [ addEventListener + .filter() ]

   ONE listener on the whole filter bar. When a button is
   clicked: work out which products to show, put them on the
   page, and light up the clicked button with classList.toggle().

   The function you hand to .filter() is a CALLBACK — .filter
   runs it on every product and keeps the ones that return true.
   ------------------------------------------------------------ */

filters.addEventListener("click", (event) => {
  const onSaleOnly = event.target.id === "btn-sale";
  const under30 = event.target.id === "btn-under30";

  // Step 1: Filter the products based on onSaleOnly
  let visible = products;
  if (onSaleOnly) {
    visible = products.filter((product) => product.onSale === true);
  }

  if(under30){
     visible = products.filter((product) => product.price < 30);
  }

  // Step 2: Show the remaining products on the page with productsToHTML function and innerHTML
    productList.innerHTML = productsToHTML(visible)
  // Step 3: Toggle the "active" class on the buttons to show which one is selected, either btnAll or btnSale
  btnAll.classList.remove("active");
  btnSale.classList.remove("active");
  btn_30.classList.remove("active");
  btnClear.classList.remove("active");

  event.target.classList.add("active")


});


/* ------------------------------------------------------------
   Task 4 ✅ — renderCart()   [ .map() + the DOM ] - DONE!

   Show how many items are in the cart, and list their names.
   ------------------------------------------------------------ */

function renderCart() {
  cartCount.textContent = cart.length;

  // Qeyntan AI ban isticmalay
 totalCount.textContent = cart.reduce((sum, itemName) => {
  const product = products.find((p) => p.name === itemName);
  return sum + (product ? product.price : 0);
}, 0);



    

  cartItems.innerHTML = cart
    .map((name) => `<li>${name}</li>`)
    .join("");
}


/* ------------------------------------------------------------
   Task 5 ✍️ — Add to Cart   [ ONE addEventListener ]

   Instead of adding a listener to every button, we add ONE
   listener to the whole product list. When something inside it
   is clicked, we check: was it an Add to Cart button? If so,
   read its data-name and push it into the cart.

   event.target is the exact thing the user clicked.
   ------------------------------------------------------------ */

productList.addEventListener("click", (event) => {
   // Step 1: Check if the clicked element has the class "add-btn"
   const addBtn = event.target.closest(".add-btn");
   if(!addBtn) return;
    console.log(addBtn)
    // // Step 2: If it does, read the product name from data-name and push it into the cart array
    const product = addBtn.dataset.name;
    cart.push(product);

    console.log(cart)
  

    // Step 3: Call renderCart() to update the cart display

    renderCart();

});

btnClear.addEventListener("click", (event) => {
  cart = [];
  renderCart();
})

/* ------------------------------------------------------------
   First paint — show all products and draw the empty cart.
   ------------------------------------------------------------ */

productList.innerHTML = productsToHTML(products);
renderCart();