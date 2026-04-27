// effect when doing scroll header 

window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");

    if(window.scrollY > 50){
        header.style.background = "rgba(0,0,0,0.9)";
        header.style.boxShadow = "0 0 20px #a855f7";
    }else{
        header.style.background = "rgba(0,0,0,0.6)";
        header.style.boxShadow = "none";
    }
});

//animation to text 

window.onload = () => {
    document.querySelector(".home-content").style.opacity = "1";
};

//button to console

console.log("Black Venom Website Loaded");