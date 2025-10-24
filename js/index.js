//פונקציה שמחליפה את התמונות בדף הבית
let i = 1;
function loudImg() {
  let containerImg = document.getElementById("containerImg");
  containerImg.style.backgroundImage = `url("../img/${i}.jpg")`;
  i++;
  if (i > 4) i = 1;
}
setInterval(loudImg, 6000);
if (!JSON.parse(localStorage.getItem("Replays"))) {
  let Replays = [
    { name: "שרה", message: "היה מדהים! הצוות היה מקצועי מאוד. ממליצה בחום!",time:'8.6.2025, 18:29:40' },
    { name: "יוסי", message: "המשקפיים שקניתי הם פשוט מושלמים! תודה רבה!",time:'8.6.2025, 18:30:00' },
    { name: "מיכל", message: "החוויה הייתה נהדרת, השירות היה אדיב והמשקפיים איכותיים.",time:'8.6.2025, 18:30:20' },
  ];
  localStorage.setItem("Replays", JSON.stringify(Replays));
}

// פונקציה שמוסיפה את התאריך והשעה הנוכחיים לתגובה
function getEventTime() {
  const now = new Date();
  return now.toLocaleString(); 
}

// פונקציה שמוסיפה תגובה חדשה לlocalStorage
function addreplay() {
  event.preventDefault();
  let nameInput = document.getElementById("nameInput");
  let messageTextarea = document.getElementById("messageTextarea");
  let newReply = {
    name: nameInput.value,
    message: messageTextarea.value,
    time: getEventTime(),
  };
  let Replays = JSON.parse(localStorage.getItem("Replays"));
  Replays.push(newReply);
  localStorage.setItem("Replays", JSON.stringify(Replays));
  location.window = "../index.html";
  showReplay();
}
// פונקציה שמציגה את התגובות שנשמרו בlocalStorage
function showReplay() {
  let Replays = JSON.parse(localStorage.getItem("Replays"));
  let title = document.createElement("h1");
  title.innerText = "לקוחות מספרים:";
  let boxIcon = document.createElement("span");
  boxIcon.className = "boxIcon";
  const count = document.createElement("span");
  count.id = "icon-count";
  count.innerText = Replays.length;
  let icon = document.createElement("img");
  icon.src = "../img/reply.jpg";
  length = Replays.length;

  let replayContainer = document.getElementById("replayContainer");
  replayContainer.innerHTML = "";
  replayContainer.appendChild(title);

  replayContainer.appendChild(boxIcon);
  boxIcon.appendChild(count);
  boxIcon.appendChild(icon);

  for (let index = 0; index < Replays.length; index++) {
    let div = document.createElement("div");
    div.className = "replay";
    replayContainer.appendChild(div);
    let divTitel = document.createElement("div");
    divTitel.className = "divTitel";
    div.appendChild(divTitel);
    let name = document.createElement("h3");
    name.innerText = Replays[index].name + "  הגיב:  ";
    divTitel.appendChild(name);
    let iconReplay = document.createElement("img");
    iconReplay.src = "../img/user.jpg";
    name.prepend(iconReplay);
    let timeDiv = document.createElement("div");
    timeDiv.className = "time";
    timeDiv.innerText = Replays[index].time;
    divTitel.appendChild(timeDiv);
    let message = document.createElement("p");
    message.innerText = Replays[index].message;
    div.appendChild(message);
  }
}
showReplay();
