let brg = document.querySelector(".burger");
console.log(brg);
let ul = document.querySelector(".ull");
console.log(ul);

brg.addEventListener("click", () => {
    ul.classList.toggle("show");
  });