// פונקציה שמבצעת רישום משתמש חדש או כניסה למשתמש קיים
function IsUser() {
  event.preventDefault();
  let allDetailes = document.getElementsByTagName("input");
  let users = JSON.parse(localStorage.getItem("users"));
  for (let index = 0; index < users.length; index++) {
    if (
      allDetailes[0].value === users[index].userEmail &&
      allDetailes[1].value === users[index].userPassword
    ) {
      localStorage.setItem("user", users[index].userName);
      window.history.back();
      return;
    }
  }
  sessionStorage.setItem("email", allDetailes[0].value);
  sessionStorage.setItem("password", allDetailes[1].value);
  window.location = "../html/signUp.html";
}

// פונקציה ששומרת את פרטי המשתמש הנוכחי
function saveUser() {
  event.preventDefault();
  if (!localStorage.getItem("users"))
    localStorage.setItem("users", JSON.stringify([]));
  let allDetailes = document.getElementsByTagName("input");
  let user = {
    userName: allDetailes[0].value,
    userEmail: allDetailes[1].value,
    userPhone: allDetailes[2].value,
    userPassword: allDetailes[3].value,
  };
  let users = JSON.parse(localStorage.getItem("users"));
  for (let index = 0; index < users.length; index++) {
    if (allDetailes[1].value == users[index].userEmail) {
      localStorage.setItem("user", allDetailes[0].value);
      window.location = "../html/index.html";
      return;
    }
  }
  localStorage.setItem("user", allDetailes[0].value);
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  window.location = "../html/index.html";
}

// פונקציה שמביאה את שם המשתמש ומציגה אותו
function hello() {
  if (localStorage.getItem("user")) {
    let hello = document.createElement("h2");
    hello.innerText = "שלום,  " + localStorage.getItem("user");
    let box = document.getElementById("hello");
    box.appendChild(hello);
    box.addEventListener("click", () => {
      window.location = "../html/login.html";
    });
    document.getElementById("user").style.display = "none";
  }
}
function fillInputs() {
  const email = sessionStorage.getItem("email");
  const name = sessionStorage.getItem("password");
  document.getElementById("emailInput").value = email;
  document.getElementById("passwordInput").value = name;
}
hello();

//פונקציה ששומרת את ההגדרות של המשתמש
function saveSetting() {
  event.preventDefault();
  if (localStorage.getItem("user")) {
    let form = event.currentTarget;
    let user = localStorage.getItem("user");
    let users = JSON.parse(localStorage.getItem("users"));
    let i;
    for (i = 0; i < users.length && users[i].userName != user; i++);
    let colorText = form.elements.colorText.value;
    let fontSize = form.elements.fontSize.value;
    let backgroundColor = form.elements.backgroundColor.value;
    users[i].colorText = colorText;
    users[i].fontSize = fontSize;
    users[i].backgroundColor = backgroundColor;
    localStorage.setItem("users", JSON.stringify(users));
    alert("ההגדרות נשמרו בהצלחה!");
    window.location = "../html/index.html";
  }
}

//פונקציה שמעדכנת הגדרות משתמש
function updateStyleUser() {
  let user = localStorage.getItem("user");
  if (user) {
    let users = JSON.parse(localStorage.getItem("users"));
    let i;
    for (i = 0; i < users.length && users[i].userName != user; i++);
    debugger;
    if (users[i].backgroundColor) {
      let options = document.getElementsByClassName("options");
      let navbar = document.getElementById("navbar");
      for (let j = 0; j < options.length; j++) {
        if (users[i].colorText === "ורוד")
          options[j].style.color = "rgb(247, 105, 149)";
        if (users[i].colorText === "צהוב")
          options[j].style.color = "rgb(252, 194, 63)";
        if (users[i].fontSize === "גדול") options[j].style.fontSize = "30px";
        if (users[i].fontSize === "קטן") options[j].style.fontSize = "10px";
      }
      if (users[i].backgroundColor === "אפור")
        navbar.style.backgroundColor = "gray";
    }
  }
}
updateStyleUser();

// פותח את סל הקניות
function openCart() {
  let sideCart = document.getElementById("sideCart");
  sideCart.innerHTML = "";
  sideCart.classList.add("open");
  document.getElementById("overlay").classList.add("active");
  let cartHeader = document.createElement("div");
  cartHeader.className = "cart-header";
  let title = document.createElement("h2");
  title.innerText = "סל קניות";
  let closeButton = document.createElement("button");
  closeButton.className = "close-btn";
  closeButton.addEventListener("click", closeCart);
  closeButton.innerText = "x";
  let shoppingBagContainer = document.createElement("div");
  shoppingBagContainer.id = "shoppingBagContainer";

  sideCart.appendChild(cartHeader);
  cartHeader.appendChild(title);
  cartHeader.appendChild(closeButton);
  sideCart.appendChild(shoppingBagContainer);

  let shoppingBag = JSON.parse(localStorage.getItem("shoppingBag"));
  if (!shoppingBag) {
    shoppingBag = [];
  }
  shoppingBagContainer.innerHTML = "";
  if (shoppingBag === null || shoppingBag.length === 0) {
    let message = document.createElement("h1");
    message.innertext = "הסל ריק כרגע. התחיל/י להוסיף פריטים!";
    shoppingBagContainer.appendChild(message);
  }
  for (let i = 0; i < shoppingBag.length; i++) {
    let item = document.createElement("div");
    item.className = "item";
    let img = document.createElement("img");
    img.src = shoppingBag[i].img;
    let itemDdetails = document.createElement("div");
    itemDdetails.className = "itemDetails";
    let desc = document.createElement("p");
    desc.innerText = shoppingBag[i].desc;
    let price = document.createElement("p");
    price.innerText = shoppingBag[i].price * shoppingBag[i].quantity + ' ש"ח';
    let quantityControl = document.createElement("div");
    quantityControl.className = "quantityControl";
    let minusBtn = document.createElement("span");
    minusBtn.textContent = "−";
    minusBtn.setAttribute("data-id", shoppingBag[i].id);
    minusBtn.addEventListener("click", minus);
    let plusBtn = document.createElement("span");
    plusBtn.textContent = "+";
    plusBtn.setAttribute("data-id", shoppingBag[i].id);
    plusBtn.addEventListener("click", plus);
    const number = document.createElement("span");
    number.textContent = shoppingBag[i].quantity;
    let deleteProductBtn = document.createElement("button");
    deleteProductBtn.innerText = "הסר";
    deleteProductBtn.setAttribute("data-id", shoppingBag[i].id);
    deleteProductBtn.addEventListener("click", deleteProduct);
    item.appendChild(img);
    itemDdetails.appendChild(desc);
    itemDdetails.appendChild(price);
    item.appendChild(itemDdetails);
    quantityControl.appendChild(plusBtn);
    quantityControl.appendChild(number);
    quantityControl.appendChild(minusBtn);
    item.appendChild(quantityControl);
    item.appendChild(deleteProductBtn);
    shoppingBagContainer.appendChild(item);
  }
  let totalCost = 0;
  for (let i = 0; i < shoppingBag.length; i++) {
    let itemTotal = shoppingBag[i].price * shoppingBag[i].quantity;
    totalCost = totalCost + itemTotal;
  }

  let totalElement = document.createElement("h4");
  totalElement.textContent = 'סה"כ לתשלום: ' + totalCost + ' ש"ח';
  shoppingBagContainer.appendChild(totalElement);

  let payment = document.createElement("button");
  payment.innerText = " לתשלום";
  payment.id = "paymentButton";
  payment.addEventListener("click", continuePayment);
  shoppingBagContainer.appendChild(payment);
}

// סגירת סל הקניות
function closeCart() {
  document.getElementById("sideCart").classList.remove("open");
  document.getElementById("overlay").classList.remove("active");
}

//עדכון מספר הפריטים בסל קניות
function updateShoppingBagCount() {
  let shoppingBag = JSON.parse(localStorage.getItem("shoppingBag"));
  let count = 0;
  if (shoppingBag) {
    for (let i = 0; i < shoppingBag.length; i++) {
      count += shoppingBag[i].quantity;
    }
  }
  let shoppingBagCount = document.getElementById("count");
  shoppingBagCount.innerText = count;
}

// פונקציות להוספה והסרה של פריטים בסל קניות
function minus() {
  updateShoppingBagCount();
  console.log(event.currentTarget.getAttribute("data-id"));
  let shoppingBag = JSON.parse(localStorage.getItem("shoppingBag"));
  for (let i = 0; i < shoppingBag.length; i++) {
    if (shoppingBag[i].id == event.currentTarget.getAttribute("data-id")) {
      if (shoppingBag[i].quantity > 1) {
        shoppingBag[i].quantity--;
      } else {
        shoppingBag.splice(i, 1);
      }
      break;
    }
  }
  localStorage.setItem("shoppingBag", JSON.stringify(shoppingBag));
  openCart();
}

function plus() {
  updateShoppingBagCount();
  let shoppingBag = JSON.parse(localStorage.getItem("shoppingBag"));
  for (let i = 0; i < shoppingBag.length; i++) {
    if (shoppingBag[i].id == event.currentTarget.getAttribute("data-id")) {
      shoppingBag[i].quantity++;
      break;
    }
  }
  localStorage.setItem("shoppingBag", JSON.stringify(shoppingBag));
  openCart();
}

function deleteProduct() {
  let shoppingBag = JSON.parse(localStorage.getItem("shoppingBag"));
  debugger;

  for (let i = 0; i < shoppingBag.length; i++) {
    if (shoppingBag[i].id == event.currentTarget.getAttribute("data-id")) {
      shoppingBag.splice(i, 1);
      break;
    }
  }
  localStorage.setItem("shoppingBag", JSON.stringify(shoppingBag));
  openCart();
  updateShoppingBagCount();
}

// פונקציה להמשך תהליך התשלום
function continuePayment() {
  let user = localStorage.getItem("user");
  let message = document.createElement("h2");
  message.id = "message";
  if (!user) {
    message.innerText = "עליך להתחבר או להירשם כדי לבצע רכישה";
    document.body.appendChild(message);
    setTimeout(() => {
      window.location = "../html/login.html";
    }, 2500);
  }
  let shoppingBag = JSON.parse(localStorage.getItem("shoppingBag"));

  if (!shoppingBag || shoppingBag.length == 0) {
    closeCart();
    message.innerText = " סל הקניות שלך ריק. הוסף פריטים לסל כדי להמשיך";
    document.body.appendChild(message);
    localStorage.removeItem("shoppingBag");
  } else {
    closeCart();
    message.innerText =
      "תודה שקנית אצלינו  !" +
      user +
      "  ,ההזמנה שלך בוצעה בהצלחה" +
      "עליך להעלות את המרשם והמשקפיים בדרך אליך...";
    document.body.appendChild(message);
    setTimeout(() => {
      localStorage.removeItem("shoppingBag");
    }, 2000);
    setTimeout(() => {
      window.location = "../html/index.html";
    }, 3000);
  }

  setTimeout(() => {
    let message = document.getElementById("message");
    message.remove();
  }, 3000);
}
updateShoppingBagCount();
