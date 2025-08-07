const bar = document.querySelector(".bar");
const colorPicker = ["pink", "orange", "yellow", "green", "aqua", "purple"];
const btnPink = document.querySelector(".pink");
const btnAqua = document.querySelector(".aqua");
const btnRandom = document.querySelector(".random");

let intervalID;

const pink = () => {
  bar.style.backgroundColor = "pink";
  clearInterval(intervalID);
};
const aqua = () => {
  bar.style.backgroundColor = "aqua";
  clearInterval(intervalID);
};

// random
const random = () => {
  clearInterval(intervalID);
  intervalID = setInterval(function () {
    const picked = Math.floor(Math.random() * 5);
    bar.style.backgroundColor = colorPicker[picked];
  }, 1000);
};

btnPink.addEventListener("click", pink);
btnAqua.addEventListener("click", aqua);
btnRandom.addEventListener("click", random);
