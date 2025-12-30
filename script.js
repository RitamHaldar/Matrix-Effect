const line = document.querySelector("h4");
const text = line.innerText;
const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
let a = () => {
  let len = 0;
  let interval = setInterval(() => {
  let result = text.split("").map((a, index) => {
      if (len > index) {
        return a;
      } else {
        return alpha[Math.floor(Math.random() * alpha.length)];
      }
    }).join("");
    line.innerText = result;
    len += 0.2;
    if (len >= text.length) {
      clearInterval(interval);
      line.innerText = text;
    }
  }, 25);
};
line.addEventListener("mouseenter", a);