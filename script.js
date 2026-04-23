"use strict";
const openMenu = document.getElementById("open__menu");
const closeMenu = document.getElementById("close__menu");

const minusCart = document.getElementById("minus");
const plusCart = document.getElementById("plus");
let cartNum = document.querySelector(".cart__num");

const cartIconNum = document.querySelector(".cart__icon__num");

const menuLists = document.querySelector(".menu");
const menuOverlay = document.querySelector(".overlay");

const cartIcon = document.querySelector(".cart__icon__div");
const basketContainer = document.querySelector(".basket__container");
const emptybasketContainer = document.querySelector(".empty__basket");
const cartBasket = document.querySelector(".cart__basket");
const cartBasketInfo = document.querySelector(".cart__basket__info");

const addToCartBtn = document.querySelector(".add__to__cart");
const cartsForm = document.querySelector(".carts");

let curAddToCartNum;

const progressIcon = document.querySelector(".progress__icons");
const productImage = document.querySelector(".product__img");

const productThumbnailsImgs = document.querySelector(".product__thumbnails");
const thumbnailsImg = document.querySelectorAll(".thumbnail");
const alertText = document.querySelector(".alert__text");

// ALL PRODUCTS INFORMATION
const products = [
  {
    productId: "pro1",
    productImgSrc: "./images/image-product-1.jpg",
    productThumbnail: "images/image-product-1-thumbnail.jpg",
  },

  {
    productId: "pro2",
    productImgSrc: "./images/image-product-2.jpg",
    productThumbnail: "images/image-product-2-thumbnail.jpg",
  },

  {
    productId: "pro3",
    productImgSrc: "./images/image-product-3.jpg",
    productThumbnail: "images/image-product-3-thumbnail.jpg",
  },

  {
    productId: "pro4",
    productImgSrc: "./images/image-product-4.jpg",
    productThumbnail: "images/image-product-4-thumbnail.jpg",
  },
];

class Good {
  constructor(productName, price, quantity, id, productUrl) {
    this.productName = productName;
    this.price = price;
    this.quantity = quantity;
    this.totalPrice = price * quantity;
    this.id = id;
    this.productUrl = productUrl;
  }
}

const goodsArr = [];
const goodsCheckoutArr = [];

let productNum = 1;
let curProduct = products[productNum - 1];

function openToggle(overlay) {
  overlay.classList.remove("hidden");
}
function closeToggle(overlay) {
  overlay.classList.add("hidden");
}

// EVENT HANDLERS
plusCart.addEventListener("click", function () {
  cartNum.textContent++;
  curAddToCartNum = +cartNum.textContent;
  if (curAddToCartNum > 0) {
    addToCartBtn.classList.add("active__btn");
  }
});
minusCart.addEventListener("click", function () {
  cartNum.textContent--;
  curAddToCartNum = +cartNum.textContent;
  if (cartNum.textContent <= 0) {
    addToCartBtn.classList.remove("active__btn");
    cartNum.textContent = 0;
  }
});

openMenu.addEventListener("click", () => {
  openToggle(menuOverlay);
});
closeMenu.addEventListener("click", () => {
  closeToggle(menuOverlay);
});

progressIcon.addEventListener("click", (e) => {
  productSlider(e, productImage);
});

function productSlider(e, imageToSwitch) {
  if (e.target.classList.contains("next__icon")) {
    if (productNum === products.length) return;
    productNum++;

    imageToSwitch.src = products[productNum - 1].productImgSrc;
    curProduct = products[productNum - 1];
  }

  if (e.target.classList.contains("prev__icon")) {
    if (productNum === 1) return;
    productNum--;

    imageToSwitch.src = products[productNum - 1].productImgSrc;
    curProduct = products[productNum - 1];

    console.log(productNum);
  }
}

cartIcon.addEventListener("click", (e) => {
  cartBasket.classList.toggle("hidden");
});

cartsForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!curAddToCartNum) return;
  cartIconNum.classList.remove("hidden");

  const productPrice = document.querySelector(".product__price");
  const productName = document.querySelector(".product__name");
  const productId = curProduct.productId;
  const prodThumbnailUrl = curProduct.productThumbnail;

  const newGood = new Good(
    productName.textContent,
    +productPrice.textContent,
    curAddToCartNum,
    productId,
    prodThumbnailUrl,
  ); //CREATE A NEW PRODUCT CLASS

  // CHECK IF NEW PRODUCT ADDED IS ALREADY ADDED
  const oldGood = goodsArr.find((good) => good.id === newGood.id);
  const oldGoodIndex = goodsArr.findIndex((good) => good.id === newGood.id);

  if (oldGood && oldGood.quantity !== newGood.quantity) {
    goodsArr[oldGoodIndex] = newGood;
    updateCartUI();
  } //UPDATE THE OLD PRODUCT QUANTITY IF NEW INFO IS DIFFERENT

  if (!oldGood) {
    goodsArr.push(newGood); //PUSH NEW GOOD TO GOOOD ARARYS
    alertText.innerHTML = 'Product added to Cart!'
    updateCartUI();
  } //only adds good to goodsArr if it is new

  alertText.classList.remove("hidden");

  setTimeout(() => {
    alertText.classList.add("hidden");
  }, 2000);
});

productThumbnailsImgs.addEventListener("click", (e) => {
  // PICK PRODUCT USING THUMBNAIL
  switchImageByThumbnail(e, productImage);
});

function switchImageByThumbnail(e, imageToSwitch) {
  if (!e.target.classList.contains("thumbnail")) return;
  thumbnailsImg.forEach((th) => th.classList.remove("thumbnail__active"));
  e.target.classList.add("thumbnail__active");
  const pickedproductId = e.target.dataset.id;

  const productPicked = products.find(
    (pro) => pro.productId === pickedproductId,
  );
  imageToSwitch.src = productPicked.productImgSrc;
  curProduct = productPicked;
}

// UPDATE CART UI AFTER ADDING PRODUCT TO CART

function updateCartUI() {
  cartBasketInfo.innerHTML = "";
  goodsArr.forEach((good) => updateCart(good));
}

// UPDATE CART WHEN GOOD IS ADDED TO CART
function updateCart(good) {
  cartIconNum.textContent = goodsArr.length;

  let productEl = document.createElement("div");
  productEl.className = "basket__region";
  productEl.setAttribute("data-id", good.id);

  productEl.innerHTML = `
                <div class="cart__info">
                    <div class="sub__cart">
                        <img
                            class="cart__product"
                            src="${good.productUrl}"
                            alt=""
                        />
                        <div class="cart__product__info">
                            <p>${good.productName}</p>
                            <p class="cart__price">
                                $${good.price} x ${good.quantity}
                                <strong>
                                <span class="price__total">$${good.totalPrice}</span>
                                </strong>
                            </p>
                        </div>
                    </div>
                    <img class="delete__icon" src="/images/icon-delete.svg" alt="" />
                </div>

                    <button class='checkout__btn btn'>Checkout</button>
      `;

  cartBasketInfo.prepend(productEl);

  const deleteIcon = productEl.querySelector(".delete__icon");
  deleteIcon.addEventListener("click", () => {
    const prodToBeDelEl = deleteIcon.closest(".basket__region");
    const prodToBeDelId = prodToBeDelEl.getAttribute("data-id");
    const productToBeDeleted = goodsArr.findIndex(
      (good) => good.id === prodToBeDelId,
    );
    goodsArr.splice(productToBeDeleted, 1);
    updateCartUI();

    alertText.innerHTML = "Product Deleted!";
    alertText.classList.remove("hidden");

    setTimeout(() => {
      alertText.classList.add("hidden");
    }, 2000);

    if (goodsArr.length === 0) {
      cartBasketInfo.innerHTML = "Your cart is empty";
      cartIconNum.innerHTML = 0;
    }
  }); //DELETE PRODUCT FROM CART

  const checkoutBtn = productEl.querySelector(".checkout__btn");

  checkoutBtn.addEventListener("click", (e) => {
    const prodToCheckout = checkoutBtn.closest(".basket__region");
    const prodToCheckoutId = prodToCheckout.getAttribute("data-id");
    const productToCheckout = goodsArr.findIndex(
      (good) => good.id === prodToCheckoutId,
    );
    goodsArr.splice(productToCheckout, 1);
    goodsCheckoutArr.push(productToCheckout);
    updateCartUI();
    alertText.innerHTML = "Product checked out!";
    alertText.classList.remove("hidden");

    setTimeout(() => {
      alertText.classList.add("hidden");
    }, 2000);

    if (goodsArr.length === 0) {
      cartBasketInfo.innerHTML = "Your cart is empty";
      cartIconNum.innerHTML = 0;
    }
  });
}

// DISPLAY LIGHTBOX GALLERY
const lightBoxOverlay = document.querySelector(".lightbox__overlay");
const closeGalleryIcon = lightBoxOverlay.querySelector("#close__menu");
const gallerySlideIcons = lightBoxOverlay.querySelector(".progress__icons");
const galleryLargeImage = lightBoxOverlay.querySelector(".product__img");
const galleryThumbnails = lightBoxOverlay.querySelector(".product__thumbnails");

productImage.addEventListener("click", () => {
  if (window.matchMedia("(min-width: 760px)").matches)
    lightBoxOverlay.style.display = "flex";
});

closeGalleryIcon.addEventListener("click", () => {
  lightBoxOverlay.style.display = "none";
});

gallerySlideIcons.addEventListener("click", (e) => {
  productSlider(e, galleryLargeImage);
});

galleryThumbnails.addEventListener("click", (e) => {
  switchImageByThumbnail(e, galleryLargeImage);
});
