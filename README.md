Landing Page – Rock Band (HTML & CSS Assessment)

---ATTENTION---

The idea was this Project Structure

├── assets
│ ├── css
│ │ └── style.css
│ ├── icons
│ │ └── logo.ico
│ ├── img
│ │ ├── img-1.jpg ... img-10.jpg
│ │ └── guide.png
│ └── js
│ └── main.js
├── index.html
└── README.md

But when organizing the folders and such, the page didn't appear as such...

This project is divided into 4 pages; the idea was for it to be a professional multi-window page.

Composed of:

HTML5, CSS3, and JS

The goal is to transform this base into a visually appealing, responsive, and well-structured website that promotes the band, its identity, and its upcoming events.

The index is designed as the homepage of a company called Onix, which supports local and international artists.
The index is made up of the following languages: CSS3 and JS, whose names are styles.css and script.js.

I used various tools, such as Google Fonts, which helped me improve the text on the page, among others.
Throughout these code snippets, you'll find comments that allow you to observe and analyze each part of the code.

On the index page, clicking "Get started" takes you to the rock page, nicknamed rock.html, created using styles2.css and script2.js. All the buttons and text links lead to sections with provided information, designed to explain what rock music is, who the band is, and so on.

The band's name is Venom. This page consists of content and cards, aiming to create a more aesthetically pleasing website. Clicking the "Album" section at the top takes you to the band's main page, nicknamed venom.html, created using style3.css and script3.js.

venom.html is designed to resemble an album, featuring a multimedia carousel, cards, and interactive buttons. Clicking the "About" section takes you to another page about the band Venom, which uses different typography and features detailed code.

---ANIMATION---

The pages feature animated text, buttons, and links to subsequent web pages. JavaScript and CSS were used for some of these animations.

For the floating images, a class was also given to allow the image to have a neon background in the about.html section of the page.

---PARALLAX---

window.addEventListener("scroll", function(){

const scrolled = window.scrollY;

const heroImg = document.querySelector(".hero-image img");

const heroText = document.querySelector(".hero-text");

heroImg.style.transform = `translateY(${scrolled * 0.2}px)`;

heroText.style.transform = `translateY(${scrolled * 0.08}px)`;

});

This code is located in script2.js, which is part of the venom.html page. I created a small parallax effect so that it stays perfectly in the nav bar when scrolling down.

---ANIMATION LIGHT GREEN---

This animation allows the green light to follow the scrolling and not remain static on the page. It's located in index.html and rock.html, which contain the same design in styles.css.

---ANIMATION PAGE TRANSITION---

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

(script.js) This animation goes with the style.css, index.html, and rock.html pages.

Well, the truth is that I wanted to create the page based on my imagination and I wanted it to be aesthetically pleasing, so I didn't include a grid with columns and rows. I replaced them with a more aesthetically pleasing card with an effect that is more noticeable when the cursor hovers over it.

The project is ready to be uploaded as a real and functional one with a few more modifications.

---IMAGES---

I used all kinds of images; I didn't use icons. Most of them are in .jpg format. I took the ones from the GitHub resource and some from Google to make it more aesthetically pleasing than expected.


