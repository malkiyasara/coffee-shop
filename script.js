let search = document.querySelector('.search-box');

document.querySelector('#search-icon').onclick =()=>{
    search.classList.toggle('active');
    navbar.classList.remove('active');
}

let navbar = document.querySelector('.navbar');
 
document.querySelector('#menu-icon').onclick =()=>{
    navbar.classList.toggle('active');
    search.classList.remove('active');
}
window.onscroll =()=>{
    navbar.classList.remove('active');
    search.classList.remove('active')
}
let header = document.querySelector('header');
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});

const body = document.querySelector("body");
const modeBtn = document.createElement("button");
modeBtn.innerText = "🌓";
modeBtn.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    padding: 10px 15px;
    border: none;
    background: var(--main-colour);
    color: white;
    border-radius: 5px;
    cursor: pointer;
    z-index: 2000;
`;
document.body.appendChild(modeBtn);

modeBtn.onclick = () => {
    body.classList.toggle("dark-mode");
};

const topBtn = document.createElement("button");
topBtn.innerText = "↑";
topBtn.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 25px;
    padding: 10px;
    background: var(--main-colour);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 20px;
    display: none;
    cursor: pointer;
    z-index: 2000;
`;
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

let cartCount = 0;
const cartIcon = document.querySelector(".bx-cart-alt");
const cartBadge = document.createElement("span");

cartBadge.style.cssText = `
    background: red;
    color: white;
    padding: 2px 6px;
    border-radius: 50%;
    font-size: 12px;
    position: absolute;
    top: -5px;
    right: -10px;
`;
cartBadge.innerText = cartCount;
cartIcon.style.position = "relative";
cartIcon.appendChild(cartBadge);

document.querySelectorAll(".product-container .content a").forEach(btn => {
    btn.onclick = () => {
        cartCount++;
        cartBadge.innerText = cartCount;
        btn.innerText = "Added!";
        setTimeout(() => btn.innerText = "Add To Cart", 1000);
    };
});

const revealElements = document.querySelectorAll("section, .box");

function revealOnScroll() {
    revealElements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

// Initial styling for hidden state
revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "0.8s ease-in-out";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();