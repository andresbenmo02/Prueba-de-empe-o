// Reveal Animation

const revealItems = document.querySelectorAll(
".hero-left, .hero-right, .stat-box, .grid-img, .trend-text"
);

function revealOnScroll(){

    const trigger = window.innerHeight - 80;

    revealItems.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if(top < trigger){
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }

    });

}

revealItems.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = "all .9s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Page Transition

document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function(e){

        const href = this.getAttribute("href");

        if(
            href &&
            href.includes(".html")
        ){

            e.preventDefault();

            document.body.classList.add("fade-out");

            setTimeout(() => {
                window.location.href = href;
            }, 600);

        }

    });

});


// Header Effect

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if(header){

        if(window.scrollY > 30){
            header.style.background = "rgba(15,15,13,.85)";
            header.style.backdropFilter = "blur(12px)";
        }else{
            header.style.background = "transparent";
        }

    }

});

console.log("Premium Transition Active");