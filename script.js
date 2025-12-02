const price = document.getElementById("price");
const name = document.getElementById("name");
const relevance = document.getElementById("relevance");
const btns = document.querySelectorAll(".btn");
const select = document.getElementById("select");
let selected = "price";


price.addEventListener("click", () => {
  price.style.backgroundColor = "rgb(71,128,255)";
  price.style.color = "white";
  name.style.backgroundColor = "white";
  name.style.color = "black";
  relevance.style.backgroundColor = "white";
  relevance.style.color = "black";
});

name.addEventListener("click", () => {
  name.style.backgroundColor = "rgb(71,128,255)";
  name.style.color = "white";
  price.style.backgroundColor = "white";
  price.style.color = "black";
  relevance.style.backgroundColor = "white";
  relevance.style.color = "black";
});

relevance.addEventListener("click", () => {
  relevance.style.backgroundColor = "rgb(71,128,255)";
  relevance.style.color = "white";
  price.style.backgroundColor = "white";
  price.style.color = "black";
  name.style.backgroundColor = "white";
  name.style.color = "black";
});

btns.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    btns.forEach((btn) => {
      btn.classList.remove('active');
    });
    event.target.classList.add('active');
    selected = event.target.getAttribute('data');
    select.value = selected;
  });
});

select.addEventListener('change', (event) => {
  selected = event.target.value;
  btns.forEach((btn) => {
    if (btn.getAttribute('data') === selected) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
});
