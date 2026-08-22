const boxRed = document.querySelector(".box-red");
const boxBlue = document.querySelector(".box-blue");
const boxGreen = document.querySelector(".box-green");

let redPosition = 0;

const animInterval = setInterval(() => {
  boxRed.style.transform = `translateX(200px)`
  boxBlue.style.backgroundColor = "aqua";
  boxGreen.style.transform = `scale(1.5)`;
}, 2000);
