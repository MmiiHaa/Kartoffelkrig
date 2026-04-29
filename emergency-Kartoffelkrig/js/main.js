document
  .querySelector("#hotspugt_våben")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspugt_våben")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  document.querySelector("#hotspugt_våben_circle").style.fill = "#ed7933";
}
function headUnHighlight() {
  document.querySelector("#hotspugt_våben_circle").style.fill = "#965c30";
}
document
  .querySelector("#hotspugt_kartoffel")
  .addEventListener("mouseover", highlightKartoffel);
document
  .querySelector("#hotspugt_kartoffel")
  .addEventListener("mouseout", unHighlightKartoffel);

function highlightKartoffel() {
  document.querySelector("#hotspugt_kartoffel_circle2").style.fill = "#ed7933";
}
function unHighlightKartoffel() {
  document.querySelector("#hotspugt_kartoffel_circle2").style.fill = "#965c30";
}
document
  .querySelector("#hotspugt_salt")
  .addEventListener("mouseover", highlightSalt);
document
  .querySelector("#hotspugt_salt")
  .addEventListener("mouseout", unHighlightSalt);

function highlightSalt() {
  document.querySelector("#hotspugt_salt_circle3").style.fill = "#ed7933";
}

function unHighlightSalt() {
  document.querySelector("#hotspugt_salt_circle3").style.fill = "#965c30";
}

function highlight(el) {
  el.style.transform = "scale(1)";
  el.style.transformOrigin = "center center";
}

function unHighlight(el) {
  el.style.transform = "scale(1)";
}

function headInfo() {
  console.log("headInfo");

  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#efficiency").classList.add("fadeIn");
  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector("#requirement").classList.add("fadeIn");

  document.querySelector("requirement").addEventListener("clik", cleanup);

  document.querySelector(".info-text>h2").textContent = "våben!";
  document.querySelector(".info-text> article>p").textContent =
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellat fugiat reprehenderit ipsum unde ab quaerat commodi deleniti quam, assumenda at, iusto possimus qui voluptate dignissimos, aliquam quibusdam quia voluptates blanditiis.";
  document.querySelector("#efficiency").innerHTML =
    "<h3>Effektivitet</h3><p>blha blha .";
  document.querySelector(".info-textimg").src = "img/køleskap";
  document.querySelector(".info-text img").alt =
    " kartoffler hopper ude af køleskabet";
}

function showVåben() {
  document.querySelector(".placeholder").textContent =
    "-HVORDAN HÅNDTER MAN BÆSTET? brug en kniv eller et andet form for våden der er stapt der kan skarer bæste over. Der efter brug en gaffel til at spide katoffelen og fyld dine lunger godt med luft for nu skal der puste så den ikke ender med at give dig en brændskade.";
}

function showKartoffel() {
  document.querySelector(".placeholder").textContent =
    "-HVAD ER DETTE? Denne katoffel er kendt med mange navne men det mest kendet er Bæst som blev opdaget da en Hans Peter blev overfaldet i sit køkken da hans kartoffeler hoppe ud.";
}

function showSalt() {
  document.querySelector(".placeholder").textContent =
    "-KAN MAN OVERLEVEDE HVED AT BLIVE BÆSTET'S VEN?  Ja man det kræver meget abejde, man skal give den en spar dag, hvor man  magsser den til en er most og drys endlig en masse former for   ";
}

function cleanup() {
  console.log("cleanup");
}
