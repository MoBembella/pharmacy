
// start them mode
let body=document.querySelector('body')
let mode=document.querySelector('.mode')
if (localStorage.getItem('theme')=='night') {
   mode.innerHTML='<i class="fa-regular fa-moon"></i> Night'
   body.classList.add('nightRoot')

} else {
   mode.innerHTML='<i class="fa-regular fa-sun"></i> Light'
   body.classList.remove('nightRoot')
   }


mode.addEventListener('click',function () {
    let isNight= body.classList.toggle('nightRoot')
    if (isNight) {
        mode.innerHTML='<i class="fa-regular fa-moon"></i> Night'
        localStorage.setItem('theme','night')    
    } else {
       mode.innerHTML='<i class="fa-regular fa-sun"></i> Light'   
       localStorage.setItem('theme','light')
    }
})
// end them mode
// start no product
let increase=document.querySelectorAll('.increase')
let decrease=document.querySelectorAll('.decrease')
let val=document.querySelectorAll('.val')

for(let i=0;i< increase.length;i++){
    let num=1
    increase[i].addEventListener('click',function () {
       num++
       val[i].innerText=`${num}`
    })
  
    
    decrease[i].addEventListener('click',function () {
       if (num>1) {
          num--
          val[i].innerText=`${num}`
          
       } 
    })
}

// end no product
// start add card to array
let products= JSON.parse(localStorage.getItem('products')) ||[]
let addToCart=document.querySelectorAll('.addToCart')
let image=document.querySelectorAll('.image')
let namePro=document.querySelectorAll('.NamePro')
let pric=document.querySelectorAll('.pric')
let noBag=document.querySelector('.noBag')
let totalVal=0
for(let i=0;i<products.length;i++){
totalVal+=products[i].val
}
 noBag.innerText=totalVal

for(let i=0;i<addToCart.length;i++){
   addToCart[i].addEventListener('click',function () {
      let prod={ 
         id:Math.floor(Math.random() * 1000000),
         imagePro:image[i].src,
         namePro:namePro[i].innerText,
         pric:pric[i].innerText,
         val: +val[i].innerText,
      }
      let existing=products.find(function (e) {
         return e.namePro===prod.namePro
      })
      if (existing) {
         existing.val+=prod.val
      } else {
         
         products.push(prod)
      }     
      
      localStorage.setItem('products',JSON.stringify(products))
      console.log(products)
      let totalVal=0
      for(let i=0;i<products.length;i++){
       totalVal+=products[i].val
      }
      noBag.innerText=totalVal
      val[i].innerText = '1';
   })
}
// end add card to array
// start ShopAll btn
let Shop=document.querySelectorAll('.Shop')
for(let i=0;i<Shop.length;i++){
   Shop[i].addEventListener('click',function () {
      window.location.href='shop.html'
   })
   
}
// end ShopAll btn