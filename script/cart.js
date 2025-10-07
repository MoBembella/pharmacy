// start theme mode
let body = document.querySelector('body');
let mode = document.querySelector('.mode');

if (localStorage.getItem('theme') == 'night') {
  mode.innerHTML = '<i class="fa-regular fa-moon"></i> Night';
  body.classList.add('nightRoot');
} else {
  mode.innerHTML = '<i class="fa-regular fa-sun"></i> Light';
  body.classList.remove('nightRoot');
}

mode.addEventListener('click', function () {
  let isNight = body.classList.toggle('nightRoot');
  if (isNight) {
    mode.innerHTML = '<i class="fa-regular fa-moon"></i> Night';
    localStorage.setItem('theme', 'night');
  } else {
    mode.innerHTML = '<i class="fa-regular fa-sun"></i> Light';
    localStorage.setItem('theme', 'light');
  }
});
// end theme mode


// start bag calculations
let subtotal = document.querySelector('.subtotal');
let total_price = document.querySelector('.total-price');
let noBag = document.querySelector('.noBag');
let cart_items = document.querySelector('.cart-items');

let products = JSON.parse(localStorage.getItem('products')) || [];
let totalQuantity = 0;
let totalSubtotal = 0;

// إنشاء عناصر الكارت
for (let i = 0; i < products.length; i++) {
  let price = parseFloat(products[i].pric.replace('$', ''));
  let quantity = products[i].val;
  let total = price * quantity;

  totalQuantity += quantity;
  totalSubtotal += total;

  cart_items.innerHTML += `
    <div class="cart-item">
      <img src='${products[i].imagePro}' alt="Product">
      <div class="details">
        <h4>${products[i].namePro}</h4>
        <p>${products[i].pric}</p>
      </div>
      <div class="quantity">
        <button class="decrease">-</button>
        <span class="val">${quantity}</span>
        <button class="increase">+</button>
      </div>
      <div class="total">$${total.toFixed(2)}</div>
      <div class="del"><i class="fa-regular fa-trash-can"></i></div>
    </div>`;
}

// تحديث القيم الإجمالية
noBag.innerText = totalQuantity;
subtotal.innerText = `$${totalSubtotal.toFixed(2)}`;
total_price.innerText = `$${totalSubtotal.toFixed(2)}`;

// end bag calculations


// start update product quantities
let increase = document.querySelectorAll('.increase');
let decrease = document.querySelectorAll('.decrease');
let val = document.querySelectorAll('.val');
let totalEls = document.querySelectorAll('.total');

function saveProducts() {
  localStorage.setItem('products', JSON.stringify(products));
}

function updateBagCount() {
  let totalVal = products.reduce((sum, p) => sum + p.val, 0);
  noBag.innerText = totalVal;
}

function updateTotals() {
  let total = 0;
  for (let i = 0; i < products.length; i++) {
    let price = parseFloat(products[i].pric.replace('$', ''));
    total += price * products[i].val;
  }
  subtotal.innerText = `$${total.toFixed(2)}`;
  total_price.innerText = `$${total.toFixed(2)}`;
}

// ربط أزرار الزيادة والنقصان
for (let i = 0; i < increase.length; i++) {
  let price = parseFloat(products[i].pric.replace('$', ''));

  increase[i].addEventListener('click', function () {
    products[i].val++;
    val[i].innerText = products[i].val;
    totalEls[i].innerText = `$${(products[i].val * price).toFixed(2)}`;
    saveProducts();
    updateBagCount();
    updateTotals();
  });

  decrease[i].addEventListener('click', function () {
    if (products[i].val > 1) {
      products[i].val--;
      val[i].innerText = products[i].val;
      totalEls[i].innerText = `$${(products[i].val * price).toFixed(2)}`;
      saveProducts();
      updateBagCount();
      updateTotals();
    }
  });
}
// end update product quantities

// start delete product
let delBtns = document.querySelectorAll('.del');

for (let i = 0; i < delBtns.length; i++) {
  delBtns[i].addEventListener('click', function () {
    // حذف المنتج من المصفوفة
    products.splice(i, 1);

    // حفظ التحديث في localStorage
    localStorage.setItem('products', JSON.stringify(products));

    // إعادة تحميل الصفحة لتحديث العرض
    location.reload();
  });
}
// end delete product
if (products.length==0) {
    cart_items.innerHTML += `<p class="empity">Cart is empity <i class="fa-solid fa-cart-shopping"></i></p>` 
}