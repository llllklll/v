const cards = [
  "y.jpg",
  "yy.jpg",
  "yyy.jpg",
  "yyyy.jpg",
  "yyyyy.jpg",
  "yyyyyy.jpg"
];

function showRandomCard() {
  const randomIndex = Math.floor(Math.random() * cards.length);
  const imgElement = document.getElementById("randomCard");
  imgElement.src = cards[randomIndex];
  imgElement.style.display = "block"; // يخلي الصورة تظهر
}