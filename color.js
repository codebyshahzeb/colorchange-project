let btn = document.querySelector("button");
let body = document.querySelector("body");

let colors = [
  "red","blue","green","yellow","purple","pink","orange",
  "brown","black","white","gray","cyan","magenta","lime",
  "teal","indigo","violet","gold","silver","maroon",
  "navy","olive","coral","turquoise","beige"
];

btn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * colors.length);
  const color = colors[randomIndex];
  body.style.background = `linear-gradient(45deg, ${color}, #ffffff)`;
  btn.textContent = `Color: ${color.toUpperCase()}`;
});
