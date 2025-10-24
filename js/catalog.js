//פונקציה שיוצרת כפתורי סינון
function createbutton() {
  let containerButton = document.getElementById("types");
  let bottons = [
    { type: "BOYS", typeHebrow: "בנים", dataColor: "#1dcece" },
    { type: "GIRLS", typeHebrow: "בנות", dataColor: "rgb(247, 105, 149)" },
    { type: "SUNGLASSES", typeHebrow: "שמש", dataColor: "rgb(252, 194, 63)" },
  ];
  for (let i = 0; i < bottons.length; i++) {
    let button = document.createElement("button");
    button.id = bottons[i].type;
    button.className = "buttonType";
    button.innerText = bottons[i].typeHebrow;
    button.setAttribute("data-color", bottons[i].dataColor);
    containerButton.appendChild(button);
    button.addEventListener("click", selectType);
  }
}

//פונקציה שמקבלת מוצר בודד ויוצרת אותו
function createSingleProduct(product) {
  let newProduct = document.createElement("div");
  newProduct.className = "product";
  newProduct.setAttribute("data-id", product.id);
  let imgProduct = document.createElement("img");
  imgProduct.src = product.img;
  let descreption = document.createElement("div");
  descreption.className = "descreption";
  let model = document.createElement("h3");
  model.innerText = "דגם: " + product.model;
  let price = document.createElement("h4");
  price.innerText = "מחיר: " + product.price + ' ש"ח';
  let id = document.createElement("p");
  id.innerText = 'מק"ט: ' + product.id;
  let buttonBag = document.createElement("button");
  buttonBag.addEventListener("click", addItemToCart);
  buttonBag.innerText = "הוסף לסל";
  buttonBag.setAttribute("data-id", product.id);
  products.appendChild(newProduct);
  newProduct.appendChild(imgProduct);
  newProduct.appendChild(descreption);
  descreption.appendChild(model);
  descreption.appendChild(price);
  descreption.appendChild(id);
  descreption.appendChild(buttonBag);
  newProduct.addEventListener("click", openProductModal);
}

//פונקציה שבטעינה יוצרת את המוצרים
function createProducts() {
  let p = localStorage.getItem("glasses");
  let pObject = JSON.parse(p);
  for (let i = 0; i < pObject.length; i++) {
    createSingleProduct(pObject[i]);
  }
}

//פונקציה שמסננת לפי המין הנבחר
function selectType() {
  let products = document.getElementById("products");
  products.innerHTML = "";
  document.getElementById("top").style.backgroundImage = "none";
  let categoryText = document.createElement("h1");
  categoryText.innerText = event.currentTarget.id;
  let top = document.getElementById("top");
  top.style.backgroundColor = event.currentTarget.getAttribute("data-color");
  let buttons = document.querySelectorAll("button");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].style.backgroundColor = "white";
    buttons[i].style.color = "rgb(120, 116, 116)";
    buttons[i].style.borderColor = "rgb(120, 116, 116)";
  }
  event.currentTarget.style.backgroundColor =
    event.currentTarget.getAttribute("data-color");
  event.currentTarget.style.color = "white";
  event.currentTarget.style.borderColor = "white";
  top.innerHTML = "";
  top.appendChild(categoryText);
  let p = localStorage.getItem("glasses");
  let pObject = JSON.parse(p);
  for (let i = 0; i < pObject.length; i++) {
    if (event.currentTarget.id == pObject[i].type)
      createSingleProduct(pObject[i]);
    else if (
      (pObject[i].type == event.currentTarget.id ||
        pObject[i].type == "general") &&
      event.currentTarget.id != "SUNGLASSES"
    )
      createSingleProduct(pObject[i]);
  }
}

// פותח את המודל עם פרטי מוצר
function openProductModal() {
  let productDetails = document.querySelector(".productDetails");
  let productDetailsContent = productDetails.querySelector(
    ".productDetailsContent"
  );
  productDetailsContent.innerHTML = "";
  let idClickedProduct = event.currentTarget.getAttribute("data-id");
  let p = localStorage.getItem("glasses");
  let pObject = JSON.parse(p);
  let clickedProduct;
  for (let i = 0; i < pObject.length; i++) {
    if (pObject[i].id === idClickedProduct) {
      clickedProduct = pObject[i];
      break;
    }
  }
  let infoContainer = document.createElement("div");
  infoContainer.className = "productInfo";
  let img = document.createElement("img");
  img.src = clickedProduct.img;
  let model = document.createElement("h3");
  model.innerText = clickedProduct.model + " :דגם";
  let price = document.createElement("h4");
  price.innerText = clickedProduct.price + ' ש"ח';
  let id = document.createElement("p");
  id.innerText = clickedProduct.id + ' :מק"ט';
  let closeButton = document.createElement("button");
  closeButton.className = "closeButton";
  let color = document.createElement("p");
  color.innerText = clickedProduct.color + " :צבע";
  let description = document.createElement("p");
  description.innerText = clickedProduct.desc;
  let containerButton = document.createElement("div");
  containerButton.className = "containerButton";
  let inventory = document.createElement("p");
  if (clickedProduct.inventory > 0) inventory.innerText = "מלאי: זמין";
  else inventory.innerText = "מלאי: אזל";
  let buttonBag = document.createElement("button");
  buttonBag.addEventListener("click", addItemToCart);
  buttonBag.setAttribute(
    "data-id",
    event.currentTarget.getAttribute("data-id")
  );
  let buttonTryMe = document.createElement("button");
  buttonTryMe.innerText = "📷 נסה אותי";
  buttonBag.innerText = "הוסף לסל";
  closeButton.innerText = "x";
  closeButton.addEventListener("click", closeProductModal);
  productDetailsContent.appendChild(closeButton);
  infoContainer.appendChild(model);
  infoContainer.appendChild(price);
  infoContainer.appendChild(color);
  infoContainer.appendChild(description);
  infoContainer.appendChild(inventory);
  infoContainer.appendChild(id);
  containerButton.appendChild(buttonBag);
  // containerButton.appendChild(buttonTryMe);
  productDetailsContent.appendChild(closeButton);
  productDetailsContent.appendChild(img);
  infoContainer.appendChild(containerButton);
  productDetailsContent.appendChild(infoContainer);
  productDetails.classList.add("show-modal");
}

// סוגר את המודל
function closeProductModal() {
  const productDetails = document.querySelector(".productDetails");
  productDetails.classList.remove("show-modal");
}

// סגירה אם לוחצים מחוץ למודל
function windowOnClick() {
  const productDetails = document.querySelector(".productDetails");
  if (event.target === productDetails) {
    closeProductModal();
  }
}
window.addEventListener("click", windowOnClick);

// פונקציה שמוסיפה מוצר לסל קניות
function addItemToCart() {
  closeProductModal();
  event.stopPropagation();
  let clickedProductId = event.currentTarget.getAttribute("data-id");
  let pObject = JSON.parse(localStorage.getItem("glasses"));
  let clickedProduct;
  let i;
  for (i = 0; i < pObject.length; i++) {
    if (pObject[i].inventory > 0 && pObject[i].id === clickedProductId) {
      clickedProduct = pObject[i];
      pObject[i].inventory--;
      break;
    }
  }
  localStorage.setItem("glasses", JSON.stringify(pObject));
  if (!clickedProduct) {
    let message = document.createElement("h2");
    message.id = "message";
    message.innerText = "המוצר לא זמין במלאי";
    document.body.appendChild(message);
    setTimeout(() => {
      let message = document.getElementById("message");
        message.remove();
    }, 2000);
    return; //
  }
  //סל קניות אם אין אז מערך ריק
  if (!localStorage.getItem("shoppingBag"))
    localStorage.setItem("shoppingBag", JSON.stringify([]));
  let shoppingBag = JSON.parse(localStorage.getItem("shoppingBag"));
  //בדיקה האם המשקף הזה כבר קיים בסל אם כן להוסיף בכמות
  let foundItem = false;
  for (let i = 0; i < shoppingBag.length; i++) {
    if (shoppingBag[i].id === clickedProductId) {
      shoppingBag[i].quantity++;
      foundItem = true;
      break;
    }
  }

  //אם אין אותו בסל
  if (foundItem === false) {
    let newItem = {
      id: clickedProduct.id,
      img: clickedProduct.img,
      desc: clickedProduct.desc,
      price: clickedProduct.price,
      quantity: 1,
    };
    shoppingBag.push(newItem); // נוסיף את הפריט החדש לרשימת הסל
  }
  localStorage.setItem("shoppingBag", JSON.stringify(shoppingBag));
  debugger;
  let message = document.createElement("h2");
  message.id = "message";
  message.innerText = "הפריט נוסף בהצלחה";
  document.body.appendChild(message);
  setTimeout(() => {
    let message = document.getElementById("message");
    if (message) {
      message.remove();
    }
  }, 2000);
  updateShoppingBagCount();
  openCart();
}
