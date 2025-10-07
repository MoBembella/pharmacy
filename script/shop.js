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
// start no product
let increase = document.querySelectorAll('.increase');
let decrease = document.querySelectorAll('.decrease');
let val = document.querySelectorAll('.val');

for (let i = 0; i < increase.length; i++) {
  let num = 1;
  increase[i].addEventListener('click', function () {
    num++;
    val[i].innerText = `${num}`;
  });

  decrease[i].addEventListener('click', function () {
    if (num > 1) {
      num--;
      val[i].innerText = `${num}`;
    }
  });
}
// end no product

// start add card to array
let products = JSON.parse(localStorage.getItem('products')) || [];
let addToCart = document.querySelectorAll('.addToCart');
let image = document.querySelectorAll('.image');
let namePro = document.querySelectorAll('.NamePro');
let pric = document.querySelectorAll('.pric');
let noBag = document.querySelector('.noBag');

// حساب عدد المنتجات الموجودة بالفعل
let totalVal = 0;
for (let i = 0; i < products.length; i++) {
  totalVal += products[i].val;
}
noBag.innerText = totalVal;

// عند الضغط على زر الإضافة
for (let i = 0; i < addToCart.length; i++) {
  addToCart[i].addEventListener('click', function () {
    // نقرأ العدد من العنصر val
    let quantity = +val[i].innerText; // 👈 هنا التعديل

    let prod = { 
      id: Math.floor(Math.random() * 1000000),
      imagePro: image[i].src,
      namePro: namePro[i].innerText,
      pric: pric[i].innerText,
      val: quantity, // 👈 القيمة الفعلية
    };

    let existing = products.find(function (e) {
      return e.namePro === prod.namePro;
    });

    if (existing) {
      existing.val += quantity; // يضيف الكمية الجديدة
    } else {
      products.push(prod);
    }

    // حفظ المنتجات
    localStorage.setItem('products', JSON.stringify(products));

    // تحديث عدد المنتجات في الأيقونة
    let totalVal = 0;
    for (let i = 0; i < products.length; i++) {
      totalVal += products[i].val;
    }
    noBag.innerText = totalVal;

    // ممكن ترجع العدد لـ 1 بعد الإضافة
    val[i].innerText = '1';
  });
}
// end add card to array
// start search
let search=document.querySelector('.search')
let carts=document.querySelectorAll('.cart')
 namePro=document.querySelectorAll('.NamePro')
search.addEventListener('keyup',function () {
    let term=search.value.toLowerCase().trim()
    console.log(term)
    for(let i=0;i<carts.length;i++){
    let NameProductt=namePro[i].innerText.toLowerCase()
    if (NameProductt.includes(term)) {
        carts[i].style.display='flex'
    } else {
       carts[i].style.display='none' 
    }
    }
})
// end search
// filter
let Category = document.querySelectorAll('.Category');
 carts = document.querySelectorAll('.cart');

for (let i = 0; i < Category.length; i++) {
  Category[i].addEventListener('click', function () {
    // نجيب النوع اللي المستخدم اختاره
    let selectedCat = Category[i].getAttribute('data-cat');

    // نرجع التنسيق الافتراضي لكل الكاتيجوري
    for (let x = 0; x < Category.length; x++) {
      Category[x].style.color = '';
      Category[x].style.fontWeight = '';
    }

    // نلوّن ونبرز المختار
    Category[i].style.color = 'var(--second-color)';
    Category[i].style.fontWeight = 'bold';

    // نفلتر المنتجات
    for (let j = 0; j < carts.length; j++) {
      let productCat = carts[j].getAttribute('data-cat');

      if (selectedCat === 'All' || selectedCat === productCat) {
        carts[j].style.display = 'flex';
      } else {
        carts[j].style.display = 'none';
      }
    }
  });
}

// filter
