// Swiper Carousel

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1.2,
    spaceBetween: 25,
    loop: true,
    grabCursor: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },

    breakpoints: {
        768: {
            slidesPerView: 2.2,
        },
        1100: {
            slidesPerView: 3,
        }
    }
});


// Header blur on scroll

window.addEventListener("scroll", function(){

    const header = document.querySelector(".header");

    if(window.scrollY > 50){
        header.style.background = "rgba(0,0,0,.75)";
    }else{
        header.style.background = "rgba(0,0,0,.35)";
    }

});


// Parallax Hero

window.addEventListener("scroll", function(){

    const scrolled = window.scrollY;
    const heroImg = document.querySelector(".hero-image img");
    const heroText = document.querySelector(".hero-text");

    heroImg.style.transform = `translateY(${scrolled * 0.2}px)`;
    heroText.style.transform = `translateY(${scrolled * 0.08}px)`;

});


// Console

console.log("Black Panther Website Loaded");