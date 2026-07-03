// ===========================
// BURGER MENU
// ===========================

const burger = document.querySelector(".burger");
const burgerMenu = document.querySelector(".burger-menu");

burger.addEventListener("click", () => {
    burgerMenu.classList.toggle("active");
});

// ===========================
// SEARCH
// ===========================

const searchInput = document.querySelector(".search input");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        document.querySelectorAll(".product").forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();

            if (title.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// ===========================
// LOCAL STORAGE CART
// ===========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".product button");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        const product = this.parentElement;

        const name = product.querySelector("h3").innerText;

        const price = product.querySelector("p").innerText;

        const img = product.querySelector("img").src;

        cart.push({

            name,

            price,

            img

        });

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCounter();

        showMessage("Товар добавлен в корзину");

    });

});

// ===========================
// CART COUNTER
// ===========================

const cartLink = document.querySelector('a[href="cart.html"]');

function updateCounter() {

    if (!cartLink) return;

    cartLink.innerHTML = `Корзина (${cart.length})`;

}

updateCounter();

// ===========================
// MESSAGE
// ===========================

function showMessage(text) {

    const div = document.createElement("div");

    div.className = "message";

    div.innerText = text;

    document.body.appendChild(div);

    setTimeout(() => {

        div.classList.add("show");

    }, 50);

    setTimeout(() => {

        div.classList.remove("show");

        setTimeout(() => {

            div.remove();

        }, 300);

    }, 2000);

}

// ===========================
// SCROLL ANIMATION
// ===========================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {

    threshold: .2

});

document.querySelectorAll(".product,.category,.advantages-grid div").forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

// ===========================
// HERO BUTTON
// ===========================

const heroBtn = document.querySelector(".hero button");

if(heroBtn){

heroBtn.addEventListener("click",()=>{

document.querySelector(".products").scrollIntoView({

behavior:"smooth"

});

});

}

// ===========================
// HEADER SHADOW
// ===========================

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";

}else{

header.style.boxShadow="0 5px 20px rgba(0,0,0,.05)";

}

});

console.log("TechMarket успешно загружен.");